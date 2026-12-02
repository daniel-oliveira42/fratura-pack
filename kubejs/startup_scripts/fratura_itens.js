// priority: 0
// =====================================================================================
// Cronicas da Fratura — itens novos (KubeJS 6, Minecraft 1.20.1 Forge)
// STARTUP script: precisa estar IGUAL no servidor e em todos os clientes (registro de itens).
// O pack (packwiz) ja leva este arquivo e as texturas em kubejs/assets/kubejs/.
// Mudou aqui? Reinicie o servidor e atualize o pack; /reload nao basta.
//
// De onde vem cada item (D-16):
//   Estilhaco de Eter ....... drop da Lua Cheia (ServidorCore, luas.itemLuaCheia)
//   Areia de Quartzo ........ areia quebrada no quadrante LESTE (ServidorCore, recursos.dropsRegionais)
//   Quartzo Refinado ........ forno/alto-forno da Areia de Quartzo
//   Cristal de Eter Bruto ... ametista quebrada no quadrante NORTE (ServidorCore, recursos.dropsRegionais)
//   Cristal Arcano Lapidado . so o Arcanista fabrica (bruto + estilhaco + gema de fonte)
// =====================================================================================

StartupEvents.registry('item', event => {
  event.create('estilhaco_eter')
    .displayName('Estilhaço de Éter')
    .rarity('uncommon')
    .tooltip(Text.gray('Cai de criaturas na Lua Cheia.'))

  event.create('areia_quartzo')
    .displayName('Areia de Quartzo')
    .tooltip(Text.gray('Só nas areias do Leste. Vai ao forno.'))

  event.create('quartzo_refinado')
    .displayName('Quartzo Refinado')
    .tooltip(Text.gray('Base do quartzo rosa do Create.'))

  event.create('cristal_eter_bruto')
    .displayName('Cristal de Éter Bruto')
    .rarity('uncommon')
    .tooltip(Text.gray('Brota nas geodas do Norte.'))

  event.create('cristal_arcano')
    .displayName('Cristal Arcano Lapidado')
    .rarity('rare')
    .glow(true)
    .tooltip(Text.gray('Lapidado por Arcanistas. Pedem por ele o Aparato e a Engenharia Pesada.'))
})
