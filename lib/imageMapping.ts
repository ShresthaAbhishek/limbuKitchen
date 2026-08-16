export function getImageUrl(category: string, itemName: string): string {
  const name = itemName.toLowerCase()
  const cat = category.toLowerCase()

  // --------------------------------------------------------
  // APPETIZERS & SMALL PLATES
  // --------------------------------------------------------
  if (name.includes('gobi manchurian') || name.includes('manchurian')) return '/images/Gobi_Manchurian__crispy_cauliflower_florets_202606101946.jpeg'
  if (name.includes('sausage')) return '/images/Juicy_sausage_on_a_wooden_202606101946.jpeg'
  if (name.includes('samosa')) return '/images/Golden-brown_crispy_Samosas_with_a_202606101946.jpeg'
  if (name.includes('pakora')) return '/images/Veggie_Pakora__crispy_mixed_vegetable_202606101946.jpeg'
  if (name.includes('sha phaley') || name.includes('phaley')) return '/images/Sha_phaley__deep-fried_Tibetan_bread_202606101946.jpeg'
  if (name.includes('laphing')) return '/images/Laphing__spicy_Tibetan_cold_mung_202606101946.jpeg'
  if (name.includes('chatpatey') || name.includes('fuchka')) return '/images/Vibrant_bowl_of_Chatpatey__spicy_202606101946.jpeg'
  if (name.includes('sel roti')) return '/images/Golden-brown_fried_Sel_Roti__traditional_202606101946.jpeg'
  if (name.includes('pani puri')) return '/images/Pani_Puri__crisp_semolina_spheres_202606101946.jpeg'
  if (name.includes('sargemba')) return '/images/Sargemba__traditional_Limbu_blood_sausage_202606101946.jpeg'
  if (name.includes('lollipop')) return '/images/Chicken_Lollipops__deep-fried_chicken_wings_202606101946.jpeg'
  if (name.includes('chicken 65')) return '/images/Chicken_65__spicy,_deep-fried_pieces_202606101946.jpeg'
  if (name.includes('malekhu')) return '/images/Malekhu_Macha__crispy_deep-fried_river_202606101945.jpeg'
  if (name.includes('salad')) return '/images/house_salad.png'

  // --------------------------------------------------------
  // POTATO (ALU) DISHES
  // --------------------------------------------------------
  if (name.includes('mustang alu')) return '/images/mustang_alu.png'
  if (name.includes('pero alu')) return '/images/pero_alu_1781224789620.png'
  if (name.includes('alu dhum')) return '/images/alu_dhum_1781224782148.png'
  if (name.includes('alu mutter')) return '/images/alu_mutter.png'
  if (name.includes('alu chop')) return '/images/alu_chop.png'
  if (name.includes('tornado')) return '/images/tornado_potato.png'
  if (cat.includes('alu') || name.includes('alu')) return '/images/mustang_alu.png'

  // --------------------------------------------------------
  // NEPALI BBQ & SADEKO
  // --------------------------------------------------------
  if (name.includes('sekuwa') || name === 'sekuwa') return '/images/chicken_sekwa.png'
  if (name.includes('choila') || name === 'choila') return '/images/mutton_choila.png'
  if (name.includes('taas') || name === 'taas') return '/images/pork_taas.png'
  if (name.includes('wai wai')) return '/images/wai_wai_sadeko_1781224746847.png'
  if (name.includes('bhatmas')) return '/images/bhatmas_sadeko_1781224765940.png'
  if (name.includes('bodel')) return '/images/bodel_sadeko_1781224774721.png'
  if (name.includes('sukuti') || name.includes('sadeko') || name.includes('peanut')) return '/images/sukuti_sadeko.png'

  // --------------------------------------------------------
  // MOMO (NEPALI DUMPLINGS) — consolidated
  // --------------------------------------------------------
  if (name === 'momo' || cat.includes('momo')) return '/images/steamed_momo.png'
  if (name.includes('jhol')) return '/images/jhol_momo.png'
  if (name.includes('kotey')) return '/images/kotey_momo.png'
  if (name.includes('momo') || name.includes('dumpling')) return '/images/steamed_momo.png'

  // --------------------------------------------------------
  // LIMBU SPECIALS
  // --------------------------------------------------------
  if (name.includes('khaja set') || name.includes('khaja')) return '/images/limbu_khaja_set.jpg'
  if (name.includes('daal bhat') || name.includes('dal bhat') || name.includes('limbu daal')) return '/images/limbu_daal_bhat.png'
  if (cat.includes('limbu specials')) return '/images/limbu_daal_bhat.png'

  // --------------------------------------------------------
  // MAIN COURSES & SPECIALS
  // --------------------------------------------------------
  if (name.includes('thali') || name.includes('sampler')) return '/images/limbu_daal_bhat.png'
  if (cat.includes('biryani') || name.includes('biryani') || name === 'dum biryani') return '/images/chicken_dum_biryani.png'
  if (cat.includes('chowmein') || name.includes('chowmein') || name === 'chowmein') return '/images/chowmein.png'
  if (cat.includes('fried rice') || name.includes('fried rice') || name === 'fried rice') return '/images/chowmein.png'
  if (cat.includes('thukpa') || name.includes('thukpa') || name === 'thukpa') return '/images/thukpa.png'
  if (cat.includes('keema') || name.includes('keema') || name === 'keema noodles') return '/images/keema_noodles.png'
  if (name.includes('thenthuk') || name === 'thenthuk') return '/images/thenthuk_soup_1781224718443.png'
  if (name.includes('soup')) return '/images/thukpa.png'
  
  if (name.includes('paneer chilli')) return '/images/paneer_chilli_1781224727805.png'
  if (name.includes('fish chilli')) return '/images/fish_chilli_1781224737342.png'
  if (cat.includes('chilli') || name.includes('chilli')) return '/images/chilli_stir_fry.png'
  
  if (cat.includes('curry') || name.includes('curry') || name === 'nepali curry') return '/images/butter_chicken.png'
  if (name.includes('masala') || name.includes('korma')) return '/images/butter_chicken.png'

  // --------------------------------------------------------
  // DESSERTS & BEVERAGES
  // --------------------------------------------------------
  if (name.includes('juju')) return '/images/juju_dhau_dessert_1781224657759.png'
  if (name.includes('gulab jamun')) return '/images/gulab_jamun.png'
  if (name.includes('raasmalai')) return '/images/raasmalai.png'
  
  if (name.includes('khuwa lassi')) return '/images/khuwa_lassi_drink_1781224641549.png'
  if (name.includes('mango lassi') || name.includes('lassi')) return '/images/mango_lassi.png'
  if (name.includes('green tea')) return '/images/green_tea_drink_1781224700790.png'
  if (name.includes('iced tea')) return '/images/iced_tea_drink_1781224797199.png'
  if (name.includes('coffee')) return '/images/coffee_drink_1781224708549.png'
  if (name.includes('masala soda')) return '/images/masala_soda_drink_1781224650166.png'
  if (name.includes('chai') || name.includes('tea')) return '/images/nepali_chai.png'
  if (name.includes('bottled soda') || name.includes('bottled water')) return '/images/masala_soda_drink_1781224650166.png' // Fallback for general drinks

  // --------------------------------------------------------
  // BREADS (NAAN/PARATHA)
  // --------------------------------------------------------
  if (name.includes('garlic naan')) return '/images/garlic_naan_bread_1781224675067.png'
  if (name.includes('plain naan')) return '/images/plain_naan_bread_1781224665841.png'
  if (name.includes('alu paratha')) return '/images/alu_paratha_bread_1781224683368.png'
  if (name.includes('naan') || name.includes('paratha') || cat.includes('naan')) return '/images/plain_naan_bread_1781224665841.png'

  // --------------------------------------------------------
  // FALLBACK
  // --------------------------------------------------------
  return '/images/limbu_daal_bhat.png'
}

export function getImageUrls(category: string, itemName: string): string[] {
  const name = itemName.toLowerCase()
  const cat = category.toLowerCase()

  // --------------------------------------------------------
  // MOMO (NEPALI DUMPLINGS) — Highly visual journey
  // --------------------------------------------------------
  if (name === 'momo' || cat.includes('momo')) {
    return [
      '/images/momo.png',
      '/images/steamed_momo.png',
      '/images/jhol_momo.png',
      '/images/kotey_momo.png'
    ]
  }

  // --------------------------------------------------------
  // LIMBU SPECIALS — Highly visual journey
  // --------------------------------------------------------
  if (cat.includes('limbu specials') || name.includes('daal bhat') || name.includes('khaja set')) {
    return [
      '/images/limbu_daal_bhat.png',
      '/images/daal_bhat.png',
      '/images/sargemba.png',
      '/images/sel_roti.png'
    ]
  }

  // --------------------------------------------------------
  // PANI PURI — Highly visual journey
  // --------------------------------------------------------
  if (name.includes('pani puri')) {
    return [
      '/images/Pani_Puri__crisp_semolina_spheres_202606101946.jpeg',
      '/images/Crisp_semolina_spheres_(Pani_Puri)_202606101958.jpeg',
      '/images/panipuri.png'
    ]
  }

  // --------------------------------------------------------
  // FALLBACK TO SINGLE IMAGE
  // --------------------------------------------------------
  return [getImageUrl(category, itemName)]
}

export function getHistoryImageUrl(category: string, dishName: string): string {
  const normName = dishName.toLowerCase();
  const normCategory = category.toLowerCase();

  if (normCategory.includes('limbu special')) {
    return '/images/limbu_history.png';
  }
  
  if (normName.includes('thukpa') || normName.includes('thenthuk') || normName.includes('keema noodles')) {
    return '/images/thukpa_history.png';
  }

  if (normName.includes('laphing')) {
    return '/images/laphing_history.png';
  }

  if (normName.includes('momo') || normName.includes('sha phaley')) {
    return '/images/momo_history.png';
  }

  // Fallback if ever needed, though shouldn't be used for standard dishes anymore
  return 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?q=80&w=800&auto=format&fit=crop';
}

export function getProcessImageUrl(category: string, dishName: string): string {
  const normName = dishName.toLowerCase();
  const normCategory = category.toLowerCase();

  if (normName.includes('sargemba')) return '/images/sargemba_process.png';
  if (normCategory.includes('limbu special')) return '/images/limbu_process.png';
  
  if (normName.includes('thukpa')) return '/images/thukpa_process.png';
  if (normName.includes('thenthuk')) return '/images/thenthuk_process.png';
  if (normName.includes('keema noodles')) return '/images/keema_noodles_process.png';
  
  if (normName.includes('laphing')) return '/images/laphing_process.png';
  
  if (normName.includes('momo') || normName.includes('sha phaley')) return '/images/momo_process.png';

  // Fallback
  return 'https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=800&auto=format&fit=crop';
}
