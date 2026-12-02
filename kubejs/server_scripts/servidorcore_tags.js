// priority: 100
// =====================================================================================
// ServidorCore — tags de restricao (KubeJS 6, Minecraft 1.20.1 Forge)
// Copie para <servidor>/kubejs/server_scripts/ e use /reload para aplicar mudancas.
//
// O ServidorCore so LE estas tags (Fase 2 em diante):
//   servidorcore:classe/<classe>   (item)  -> so essa classe fabrica o item
//   servidorcore:maquina/<classe>  (block) -> so essa classe COLOCA o bloco (maquinas de producao;
//                                              o martelo do IE tambem nao monta multibloco alheio)
//   servidorcore:bancada/<classe>  (block) -> qualquer um coloca, so essa classe ABRE/USA
//   servidorcore:era/<2|3|4>       (item e block) -> liberado a partir dessa Era
//   servidorcore:cultivo/<norte|sul|leste|oeste> (block) -> planta so cresce nesse quadrante
//   servidorcore:minerio/<norte|sul|leste|oeste> (block) -> minerio so dropa nesse quadrante (fora: pedregulho)
//
// Regex (/^mod:/) pega todos os itens de um mod. IDs de mods ausentes so geram aviso no log.
// Confira cada ID com /kubejs hand segurando o item no jogo.
// =====================================================================================

ServerEvents.tags('item', event => {
  // ---------------------------------------------------------------- Engenheiro Cinetico
  event.add('servidorcore:classe/engenheiro_cinetico', [
    'create:mechanical_crafter',
    'create:deployer',
    'create:mechanical_press',
    'create:mechanical_mixer',
    'create:mechanical_drill',
    'create:steam_engine',
    'create:brass_casing',
    'create:precision_mechanism',
    'create:electron_tube',
    'create:track_station',
    'create:controls'
  ])

  // ---------------------------------------------------------------- Engenheiro Industrial
  event.add('servidorcore:classe/engenheiro_industrial', [
    /^immersiveengineering:component_/,
    /^immersiveengineering:wirecoil_/,
    'immersiveengineering:light_engineering',
    'immersiveengineering:heavy_engineering',
    'immersiveengineering:rs_engineering',
    'immersiveengineering:blastbrick',
    'immersiveengineering:blastbrick_reinforced',
    /^toms_storage:/
  ])

  // ---------------------------------------------------------------- Agronomo & Mestre Cuca
  event.add('servidorcore:classe/agronomo', [
    'farmersdelight:cooking_pot', // 0.8.2: a panela e da Doutrina (decisao do Daniel, 01/12)
    'farmersdelight:roast_chicken_block',
    'farmersdelight:stuffed_pumpkin_block',
    'farmersdelight:honey_glazed_ham_block',
    'farmersdelight:shepherds_pie_block',
    'farmersdelight:organic_compost',
    'farmersdelight:rich_soil'
  ])

  // ---------------------------------------------------------------- Arcanista
  // Obs.: a Glyph Press nao existe mais no Ars Nouveau 1.20.1. Glifos sao feitos na Scribe's Table.
  event.add('servidorcore:classe/arcanista', [
    'ars_nouveau:enchanting_apparatus',
    'ars_nouveau:arcane_core',
    'ars_nouveau:imbuement_chamber',
    'ars_nouveau:scribes_table',
    /^ars_nouveau:glyph_/,
    'minecraft:enchanting_table'
  ])

  // ---------------------------------------------------------------- Forjador & Explorador
  event.add('servidorcore:classe/forjador_explorador', [
    /^simplyswords:/,
    /^spartanweaponry:/,
    /^sophisticatedbackpacks:.*backpack$/,
    /^sophisticatedbackpacks:stack_upgrade_/,
    'explorerscompass:explorerscompass',
    'minecraft:netherite_ingot'
  ])

  // ---------------------------------------------------------------- Eras (itens)
  event.add('servidorcore:era/2', [
    /^create:.*brass/,
    'create:track',
    'create:track_station',
    'create:controls',
    'create:schedule'
  ])
  event.add('servidorcore:era/3', [
    /^immersiveengineering:.*steel/,
    'ars_nouveau:enchanting_apparatus',
    'ars_nouveau:arcane_core'
  ])
  event.add('servidorcore:era/4', [
    /^minecraft:netherite_/,
    /^sophisticatedbackpacks:netherite_/,
    'sophisticatedbackpacks:stack_upgrade_tier_4'
  ])
})

ServerEvents.tags('block', event => {
  // Maquinas de PRODUCAO: so a classe dona coloca. Maquinas de uso (fogao, vagao) ficam livres.
  event.add('servidorcore:maquina/engenheiro_cinetico', [
    'create:mechanical_crafter',
    'create:deployer',
    'create:mechanical_press',
    'create:mechanical_mixer'
  ])
  event.add('servidorcore:maquina/engenheiro_industrial', [
    'immersiveengineering:light_engineering',
    'immersiveengineering:heavy_engineering',
    'immersiveengineering:rs_engineering',
    'immersiveengineering:blastbrick',
    'immersiveengineering:blastbrick_reinforced',
    'toms_storage:ts.storage_terminal',
    'toms_storage:ts.crafting_terminal'
  ])
  // Bancadas: colocar e livre (decoracao, Bastiao), ABRIR e da classe.
  event.add('servidorcore:bancada/arcanista', [
    'ars_nouveau:enchanting_apparatus',
    'ars_nouveau:arcane_core',
    'ars_nouveau:imbuement_chamber',
    'ars_nouveau:scribes_table',
    'minecraft:enchanting_table',
    'minecraft:brewing_stand'
  ])
  event.add('servidorcore:bancada/forjador_explorador', [
    'minecraft:smithing_table'
  ])

  // Eras (blocos)
  event.add('servidorcore:era/2', [/^create:.*brass/, 'create:track_station'])
  event.add('servidorcore:era/3', ['ars_nouveau:enchanting_apparatus', 'immersiveengineering:steel_scaffolding_standard'])

  // Cultivos exclusivos por quadrante (Fase 2 bloqueia o crescimento fora deles)
  event.add('servidorcore:cultivo/sul', [
    'minecraft:cocoa',
    'farmersdelight:rice',
    'farmersdelight:rice_panicles',
    'farmersdelight:tomatoes',
    'farmersdelight:budding_tomatoes'
  ])
  // Cafe (Coffee Delight): so no Leste (decidido pelo Daniel em 2026-11-30, R-25).
  event.add('servidorcore:cultivo/leste', [
    'coffee_delight:coffee_bush'
  ])
  event.add('servidorcore:cultivo/oeste', [
    'ars_nouveau:sourceberry_bush',
    'ars_nouveau:blue_archwood_sapling',
    'ars_nouveau:red_archwood_sapling',
    'ars_nouveau:purple_archwood_sapling',
    'ars_nouveau:green_archwood_sapling'
  ])

  // Minerio regional (R-01): o GLM do ServidorCore troca o drop por pedregulho fora do quadrante
  // e fora do Overworld. Zinco so no Norte (decidido pelo Daniel em 2026-11-30); bauxita so no Leste (0.8.4).
  event.add('servidorcore:minerio/norte', [
    'create:zinc_ore',
    'create:deepslate_zinc_ore'
  ])
  // 0.8.4: bauxita (minerio de aluminio do IE) so no Leste. O cobre rico do Norte e regra a parte (GLM minerio_rico).
  event.add('servidorcore:minerio/leste', [
    'immersiveengineering:ore_aluminum',
    'immersiveengineering:deepslate_ore_aluminum'
  ])
})
