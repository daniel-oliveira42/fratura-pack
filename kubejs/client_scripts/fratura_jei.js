// priority: 0
// =====================================================================================
// Cronicas da Fratura - fichas no JEI (KubeJS 6, 1.20.1 Forge). So no CLIENTE.
// 0.9.0 (P1-05): a Torre de Perfuracao e a Bomba de Vareta sao estruturas, nao itens de bancada.
// O JEI escondia as duas, entao a busca por "Torre de Perfuracao" voltava vazia.
// Aqui elas voltam a aparecer e ganham uma ficha (aba "Informacao", tecla U no item) dizendo como montar.
// =====================================================================================

const FRATURA_FICHAS = {
  'immersivepetroleum:derrick': [
    'Torre de Perfuração (Derrick): estrutura de 5 × 8 × 5, não se fabrica na bancada.',
    'Só o Engenheiro Industrial forma. Andaime e cerca de aço pedem a Era 3.',
    'A Companhia só concede poços no quadrante SUL. Fora dele o martelo recusa.',
    'Como montar: fabrique um Projetor de Estruturas, escolha "Derrick" e trave o holograma no chão.',
    'Erga os blocos onde o holograma mostra e bata com o Martelo de Engenheiro no bloco de Engenharia Leve.',
    'Detalhes: Manual do Engenheiro > Immersive Petroleum > Torre de Perfuração.'
  ],
  'immersivepetroleum:pumpjack': [
    'Bomba de Vareta (Pumpjack): estrutura de 3 × 4 × 6, montada como a Torre de Perfuração.',
    'Só no quadrante SUL e só pelo Engenheiro Industrial. Use quando a pressão do poço zerar.',
    'O Projetor de Estruturas mostra o desenho bloco a bloco.'
  ],
  'immersivepetroleum:projector': [
    'Projetor de Estruturas: mostra no mundo, bloco a bloco, qualquer estrutura do Immersive Engineering.',
    'Clique direito no ar para escolher a estrutura. Agache e role o mouse para girar. Clique direito no chão para travar.',
    'Serve para a Torre de Perfuração, a Bomba de Vareta e as máquinas grandes do IE.'
  ]
}

JEIEvents.addItems(event => {
  event.add('immersivepetroleum:derrick')
  event.add('immersivepetroleum:pumpjack')
})

JEIEvents.information(event => {
  Object.keys(FRATURA_FICHAS).forEach(id => {
    if (Item.exists(id)) event.addItem(id, FRATURA_FICHAS[id])
  })
})

// A Torre de Perfuracao no JEI tem um icone minusculo (modelo do proprio mod). Para a busca
// "torre de perfuracao" tambem achar algo visivel, o Projetor ganha estas linhas na dica.
// O JEI pesquisa o texto das dicas por padrao.
ItemEvents.tooltip(event => {
  event.add('immersivepetroleum:projector', [
    Text.gold('Mostra como montar a Torre de Perfuração (Derrick)'),
    Text.gold('e a Bomba de Vareta (Pumpjack), bloco a bloco.')
  ])
})
