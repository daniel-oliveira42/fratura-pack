// priority: 80
// =====================================================================================
// Cronicas da Fratura — conteudo: itens novos e receitas cruzadas (KubeJS 6, 1.20.1 Forge)
// Depende de startup_scripts/fratura_itens.js. Use /reload para mudancas aqui.
//
// Receitas cruzadas: cada Doutrina precisa de algo que outra Doutrina ou outro quadrante produz.
// Analogia: e uma cozinha de restaurante. O confeiteiro nao frita, mas precisa do ovo que o
// chapeiro separa. Ninguem fecha o cardapio sozinho.
//
//   Quem precisa        O que                         De quem
//   Cinetico            Quartzo Rosa (tubo eletronico) Quartzo Refinado -> areia do LESTE
//   Arcanista           Aparato de Encantamento        Cristal Arcano (NORTE) + lingote de latao (Cinetico)
//   Industrial          Engenharia Pesada (x4)          Cristal Arcano (Arcanista + NORTE) no lugar do electrum
//   Forjador            Lingote de Netherita           electrum (Industrial) no lugar do ouro
//   Agronomo (0.8.2)    Panela do Farmer's Delight     chapas de ferro do Create (prensa = Cinetico)
//
// Os IDs das receitas foram conferidos nos jars do pack (Create 6.0.8, Ars 4.12.7, IE 10.2.0-183,
// FD 1.3.4). Uma troca que nao achar a receita so escreve aviso no log, sem quebrar o resto.
// =====================================================================================

const FRATURA_TROCAS = [
  // [id da receita, ingrediente velho, ingrediente novo]
  // O ingrediente velho e um ITEM: casa com o slot que o aceita, seja o slot item ou tag.
  ['create:crafting/materials/rose_quartz', 'minecraft:quartz', 'kubejs:quartzo_refinado'],
  ['ars_nouveau:enchanting_apparatus', 'minecraft:diamond', 'kubejs:cristal_arcano'],
  ['ars_nouveau:enchanting_apparatus', 'minecraft:gold_ingot', '#forge:ingots/brass'],
  ['immersiveengineering:crafting/heavy_engineering', 'immersiveengineering:ingot_electrum', 'kubejs:cristal_arcano'],
  ['minecraft:netherite_ingot', 'minecraft:gold_ingot', '#forge:ingots/electrum'],
  ['farmersdelight:cooking_pot', 'minecraft:iron_ingot', 'create:iron_sheet']
]

ServerEvents.recipes(event => {
  // ---------------------------------------------------------------- itens novos
  if (Item.exists('kubejs:areia_quartzo')) {
    event.smelting('kubejs:quartzo_refinado', 'kubejs:areia_quartzo').xp(0.2).id('fratura:quartzo_refinado_forno')
    event.blasting('kubejs:quartzo_refinado', 'kubejs:areia_quartzo').xp(0.2).id('fratura:quartzo_refinado_alto_forno')
  } else {
    console.error('[Fratura] Itens novos ausentes: confira startup_scripts/fratura_itens.js no servidor E no cliente.')
  }

  // Cristal Arcano: so o Arcanista fabrica (tag servidorcore:classe/arcanista abaixo). Rende 2.
  event.shapeless(Item.of('kubejs:cristal_arcano', 2), [
    'kubejs:cristal_eter_bruto',
    'kubejs:estilhaco_eter',
    '#forge:gems/source'
  ]).id('fratura:cristal_arcano')

  // ---------------------------------------------------------------- receitas cruzadas
  FRATURA_TROCAS.forEach(t => {
    var id = t[0]
    var achou = false
    event.forEachRecipe({ id: id }, r => { achou = true })
    if (!achou) {
      console.warn(`[Fratura] Receita ${id} nao encontrada; troca ${t[1]} -> ${t[2]} ignorada.`)
      return
    }
    event.replaceInput({ id: id }, t[1], t[2])
  })
  console.info(`[Fratura] ${FRATURA_TROCAS.length} trocas de receitas cruzadas aplicadas.`)
})

ServerEvents.tags('item', event => {
  // Cristal Arcano e trabalho de Arcanista (o ServidorCore barra o resultado para as outras classes).
  event.add('servidorcore:classe/arcanista', 'kubejs:cristal_arcano')
  // Agrupamento util para filtros e funis.
  event.add('fratura:recursos_regionais', ['kubejs:areia_quartzo', 'kubejs:cristal_eter_bruto'])
})
