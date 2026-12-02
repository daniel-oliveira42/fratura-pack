// priority: 90
// =====================================================================================
// ServidorCore — receitas removidas (KubeJS 6, Minecraft 1.20.1 Forge)
// Copie para <servidor>/kubejs/server_scripts/ e use /reload.
//
// Decisoes do Documento Mestre que viram receita:
//   - Ender Chest sai (substituido pelos cofres do Bastiao).
//   - Ars Nouveau: sem Warp Scroll / Stable Warp Scroll (sem o Stable nao ha Warp Portal). Blink fica.
//   - Lightman's Currency: Coin Mint desligado (moeda so entra pelo Bastiao/Companhia).
//   - Immersive Engineering: a Garden Cloche nao cultiva cultivos exclusivos de quadrante,
//     senao a regra "so cresce em casa" vira letra morta dentro de uma estufa.
//   - Autocrafters que fabricam receitas comuns sem passar pela mao do jogador saem do pack:
//     Assembler do IE e upgrade de craft das mochilas. (Mechanical Crafter do Create fica, mas com
//     allowRegularCraftingInCrafter = false em serverconfig/create-server.toml.)
//   - R-01: tufo triturado no Create nao da mais pepita de zinco (zinco e regional).
//   - R-23: a Abobora Recheada sai da Cooking Pot (que nao passa pela regra de classe) e vira
//     receita de bancada, onde o ServidorCore barra quem nao e Agronomo.
//
// Confira com /kubejs errors depois do /reload: uma linha de aviso aqui = ID que mudou de nome.
// =====================================================================================

// Itens cuja fabricacao some de TODAS as maquinas (bancada, apparatus, etc.).
const SC_SAIDAS_REMOVIDAS = [
  'minecraft:ender_chest',
  'ars_nouveau:warp_scroll',
  'ars_nouveau:stable_warp_scroll',
  'lightmanscurrency:coinmint',
  'immersiveengineering:assembler',
  'sophisticatedbackpacks:crafting_upgrade'
]

// Sementes/mudas dos cultivos exclusivos (o mesmo conjunto de servidorcore:cultivo/* em
// servidorcore_tags.js, mas aqui como ITENS, que e o que a Cloche recebe).
const SC_SEMENTES_EXCLUSIVAS = [
  'minecraft:cocoa_beans',
  'farmersdelight:rice',
  'farmersdelight:tomato_seeds',
  'ars_nouveau:sourceberry_bush',
  'ars_nouveau:blue_archwood_sapling',
  'ars_nouveau:red_archwood_sapling',
  'ars_nouveau:purple_archwood_sapling',
  'ars_nouveau:green_archwood_sapling',
  'coffee_delight:coffee_berries'
]

// R-27 (rodada 2): so o ingrediente de SEMENTE ("input") da Garden Cloche e classificado. Item direto,
// tag ou lista. Se nao der para classificar, a receita SAI (falha fechada) e o ID vai para o log.
const SC_TAG_CACHE = {}
function scTagTemExclusiva(tag) {
  if (SC_TAG_CACHE[tag] === undefined) {
    SC_TAG_CACHE[tag] = SC_SEMENTES_EXCLUSIVAS.some(id => Item.exists(id) && Ingredient.of('#' + tag).test(Item.of(id)))
  }
  return SC_TAG_CACHE[tag]
}

// Devolve true (exclusiva), false (livre) ou lanca erro (nao classificavel).
function scSementeExclusiva(input) {
  if (input == null) throw new Error('sem input')
  if (Array.isArray(input)) return input.some(x => scSementeExclusiva(x))
  if (input.item) return SC_SEMENTES_EXCLUSIVAS.indexOf(String(input.item)) >= 0
  if (input.tag) return scTagTemExclusiva(String(input.tag))
  if (input.base_ingredient) return scSementeExclusiva(input.base_ingredient)  // IE: ingrediente com quantidade
  throw new Error('formato de input desconhecido: ' + JSON.stringify(input))
}

// Fora do callback (o Rhino recusa redeclarar const dentro de funcao chamada varias vezes).
function scClassificarCloche(receita, paraRemover) {
  var id = String(receita.getId())
  try {
    var json = JSON.parse(String(receita.json))
    if (scSementeExclusiva(json.input)) paraRemover.push(id)
  } catch (e) {
    paraRemover.push(id)
    console.warn(`[ServidorCore] Cloche ${id} nao classificada (${e}); removida por seguranca.`)
  }
}

ServerEvents.recipes(event => {
  SC_SAIDAS_REMOVIDAS.forEach(id => {
    if (Item.exists(id)) {
      event.remove({ output: id })
    } else {
      console.warn(`[ServidorCore] item ${id} nao existe neste modpack; nada removido.`)
    }
  })

  // Receitas de cunhagem do proprio Coin Mint (caso alguem ja tenha um, ele fica inutil).
  event.remove({ type: 'lightmanscurrency:coin_mint' })

  // Garden Cloche: o schema da IE nem sempre e conhecido pelo KubeJS, entao procuramos o ID
  // da semente no JSON cru de cada receita do tipo cloche.
  // R-27: alem do ID direto, resolve as tags citadas na receita ("#forge:seeds/coffee" etc.)
  // contra as sementes exclusivas. Antes, uma receita por tag passava pelo filtro.
  var paraRemover = []
  event.forEachRecipe({ type: 'immersiveengineering:cloche' }, receita => scClassificarCloche(receita, paraRemover))
  paraRemover.forEach(id => event.remove({ id: id }))
  console.info(`[ServidorCore] ${paraRemover.length} receita(s) de Garden Cloche removidas: ${paraRemover.join(', ')}`)

  // R-01: tufo triturado sem zinco (mesma receita do Create 6.0.8, sem a pepita de zinco).
  event.remove({ id: 'create:crushing/tuff' })
  event.custom({
    type: 'create:crushing',
    ingredients: [{ item: 'minecraft:tuff' }],
    processingTime: 350,
    results: [
      { chance: 0.25, item: 'minecraft:flint' },
      { chance: 0.1, item: 'minecraft:gold_nugget' },
      { chance: 0.1, item: 'create:copper_nugget' },
      { chance: 0.1, item: 'minecraft:iron_nugget' }
    ]
  }).id('servidorcore:crushing/tuff_sem_zinco')

  // 0.8.4: bauxita so no Leste. A Excavator do IE tiraria minerio de aluminio da veia "laterite" em qualquer lugar
  // (ela nao passa pela loot table, entao o GLM regional nao ve). A veia volta sem o aluminio: so ferro (e titanio se existir).
  event.remove({ id: 'immersiveengineering:mineral/laterite' })
  event.custom({
    type: 'immersiveengineering:mineral_mix',
    dimensions: ['minecraft:overworld'],
    fail_chance: 0.05,
    ores: [
      { chance: 0.9, output: { tag: 'forge:ores/iron' } },
      { chance: 0.1, output: { item: 'minecraft:clay' } }
    ],
    spoils: [
      { chance: 0.2, output: { item: 'minecraft:gravel' } },
      { chance: 0.5, output: { item: 'minecraft:cobblestone' } },
      { chance: 0.3, output: { item: 'minecraft:cobbled_deepslate' } }
    ],
    weight: 20
  }).id('servidorcore:mineral/laterite_sem_bauxita')

  // R-23: Abobora Recheada sai da panela e vira receita de bancada (mesmos ingredientes + a abobora).
  // R-23 (rodada 2): remove por TIPO + SAIDA, pega variantes de outros mods/datapacks tambem.
  event.remove({ type: 'farmersdelight:cooking', output: 'farmersdelight:stuffed_pumpkin_block' })
  event.shapeless('farmersdelight:stuffed_pumpkin_block', [
    'minecraft:pumpkin',
    '#forge:crops/rice',
    '#forge:crops/onion',
    'minecraft:brown_mushroom',
    '#forge:crops/potato',
    '#forge:berries',
    '#forge:vegetables'
  ]).id('servidorcore:stuffed_pumpkin_block_bancada')
})
