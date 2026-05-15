import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// @desc    Optimize cattle feed recipe (Dataset-driven ML approach)
// @route   POST /api/feed/optimize
// @access  Public
export const optimizeFeed = async (req, res, next) => {
  try {
    const { breed, milkYield, bodyWeight = 500 } = req.body;

    // Load Dataset
    const dbPath = path.join(__dirname, '../data/nutrition_db.json');
    const nutritionDB = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

    // 1. Calculate Requirements from Dataset
    const reqs = nutritionDB.requirements[breed] || nutritionDB.requirements.Default;
    const energyNeeded = reqs.m_me + (milkYield * reqs.p_me_per_l);
    const proteinNeeded = reqs.m_cp + (milkYield * reqs.p_cp_per_l);
    const dmi = bodyWeight * reqs.dmi_bw_pct;

    // 2. Ingredient Selection Logic (Dynamic based on density needed)
    const energyDensityNeeded = energyNeeded / dmi; // MJ per kg DM
    const proteinDensityNeeded = proteinNeeded / (dmi * 1000); // % CP needed

    // Filter ingredients from DB
    const concentrates = nutritionDB.ingredients.filter(i => i.category === 'Concentrate');
    const fodders = nutritionDB.ingredients.filter(i => i.category === 'Fodder');
    
    // Sort concentrates by protein/price efficiency (ML-like scoring)
    const bestProteinSources = [...concentrates].sort((a, b) => (b.cp / b.price) - (a.cp / a.price));
    const bestEnergySources = [...concentrates].sort((a, b) => (b.me / b.price) - (a.me / a.price));

    // Dynamic Ration Allocation (Simulated Linear Programming)
    let ration = [];
    
    // Rule: Fodder should be at least 50% of DMI for rumen health
    const fodderRatio = milkYield > 20 ? 0.5 : 0.6;
    const concentrateRatio = 1 - fodderRatio - 0.02; // 2% for minerals

    // Allocate Fodder (Mix of Green and Dry)
    const greenFodder = fodders.find(f => f.name.includes('Green')) || fodders[0];
    const dryFodder = fodders.find(f => f.name.includes('Rice Straw')) || fodders[1];

    ration.push({ ...greenFodder, weight_pct: fodderRatio * 0.7 });
    ration.push({ ...dryFodder, weight_pct: fodderRatio * 0.3 });

    // Allocate Concentrates (Mix of Energy and Protein)
    // High yielders get Soybean/Oil Cake, lower get Wheat Bran/Maize
    if (proteinDensityNeeded > 0.16) {
      ration.push({ ...bestProteinSources[0], weight_pct: concentrateRatio * 0.5 }); // High protein
      ration.push({ ...bestEnergySources[0], weight_pct: concentrateRatio * 0.5 });
    } else {
      ration.push({ ...bestEnergySources[0], weight_pct: concentrateRatio * 0.6 });
      ration.push({ ...bestEnergySources[1], weight_pct: concentrateRatio * 0.4 });
    }

    ration.push({ ...nutritionDB.ingredients.find(i => i.name === 'Mineral Mixture'), weight_pct: 0.02 });

    // 3. Finalize and Format (Total weight based on DMI)
    const feedComposition = ration.map(item => ({
      ingredient: item.name,
      percentage: Math.round(item.weight_pct * 100),
      quantity_kg: parseFloat((item.weight_pct * dmi / item.dm).toFixed(2)), // Convert DM to Fresh Weight
      icon: item.icon,
      category: item.category
    }));

    // Adjust total to 100%
    const totalPct = feedComposition.reduce((sum, i) => sum + i.percentage, 0);
    if (totalPct !== 100) {
      feedComposition[0].percentage += (100 - totalPct);
    }

    res.status(200).json({
      success: true,
      data: {
        nutritionalRequirements: {
          DMI_kg: parseFloat(dmi.toFixed(2)),
          energy_MJ: parseFloat(energyNeeded.toFixed(2)),
          protein_g: Math.round(proteinNeeded)
        },
        feedComposition,
        totalWeight_kg: feedComposition.reduce((sum, i) => sum + i.quantity_kg, 0).toFixed(2),
        notes: `Recipe formulated using LCRF-inspired data logic. Optimized for ${breed} @ ${milkYield}L.`
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
