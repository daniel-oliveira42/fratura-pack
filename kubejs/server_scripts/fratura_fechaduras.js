// priority: 0
// Crônicas da Fratura - fechaduras de chave do subsolo do Bastião (KubeJS 6, MC 1.20.1)
//
// A chave é um item vanilla com NBT próprio (não dá para falsificar renomeando na bigorna):
//   /give @p minecraft:tripwire_hook{fratura_chave:"arquivos",display:{Name:'{"text":"Chave Enferrujada","italic":false,"color":"gold"}'}} 1
//   /give @p minecraft:tripwire_hook{fratura_chave:"mercador",display:{Name:'{"text":"Chave do Mercador","italic":false,"color":"dark_purple"}'}} 1
// Clique com a chave na pedra entalhada ao lado da porta de ferro: a chave é consumida e a porta abre por 5 segundos.
//
// BASTIAO = posição exata onde você estava ao dar //paste no bastiao_completo.schem (sem -a de offset extra).
const BASTIAO = { x: 0, y: 65, z: 0 }

// Posições relativas ao ponto de colagem (geradas no zonas.json: subsolo.fechadura_*)
const FECHADURAS = [
  { chave: 'arquivos', clique: [13, -11, -13], redstone: [14, -13, -12], nome: 'Arquivos Trancados' },
  { chave: 'mercador', clique: [-15, -11, 11], redstone: [-16, -13, 12], nome: 'Mercador Clandestino' },
]
const TICKS_ABERTA = 100
const BLOCO_FECHADURA = 'minecraft:chiseled_stone_bricks'
const BLOCO_SOB_PORTA = 'minecraft:stone_bricks'   // o que o gerador põe sob a porta (volta a ser isso ao fechar)

function abs(rel) {
  return { x: BASTIAO.x + rel[0], y: BASTIAO.y + rel[1], z: BASTIAO.z + rel[2] }
}

// R-79: so as portas que uma CHAVE abriu ficam registradas (dados persistentes do servidor).
// No boot, so essas voltam a fechar, e so se o bloco ainda for o redstone que a chave pos.
function scChavePendente(r) { return `fratura_fechadura_${r.x}_${r.y}_${r.z}` }

function fechar(server, r) {
  var level = server.overworld()
  var alvo = level.getBlock(r.x, r.y, r.z)
  if (alvo.id == 'minecraft:redstone_block') alvo.set(BLOCO_SOB_PORTA)
  server.persistentData.remove(scChavePendente(r))
}

BlockEvents.rightClicked(event => {
  if (String(event.hand) != 'MAIN_HAND') return
  // R-65: só no Overworld e só no bloco da fechadura.
  if (String(event.level.dimension) != 'minecraft:overworld') return
  var b = event.block
  for (var f of FECHADURAS) {
    var c = abs(f.clique)
    if (b.x != c.x || b.y != c.y || b.z != c.z) continue
    if (b.id != BLOCO_FECHADURA) return
    var item = event.item
    var tag = item && item.nbt ? item.nbt.getString('fratura_chave') : ''
    if (item.id != 'minecraft:tripwire_hook' || tag != f.chave) {
      event.player.tell(Text.of('A fechadura enferrujada não cede. Falta a chave certa.').gray().italic())
      event.cancel()
      return
    }
    var r = abs(f.redstone)
    var alvo = event.level.getBlock(r.x, r.y, r.z)
    if (alvo.id == 'minecraft:redstone_block') { event.cancel(); return }  // já está aberta
    if (alvo.id != BLOCO_SOB_PORTA) {
      console.warn(`[Fratura] ${f.nome}: esperava ${BLOCO_SOB_PORTA} em ${r.x} ${r.y} ${r.z}, achei ${alvo.id}. Confira BASTIAO.`)
      event.cancel()
      return
    }
    if (!event.player.isCreative()) item.shrink(1)
    event.server.persistentData.putBoolean(scChavePendente(r), true)
    alvo.set('minecraft:redstone_block')
    event.player.tell(Text.of(`A chave gira. ${f.nome} se abre por um instante.`).gold())
    var server = event.server
    server.scheduleInTicks(TICKS_ABERTA, () => fechar(server, r))
    event.cancel()
    return
  }
})

// Se o servidor cair com uma porta aberta pela chave, ela fecha no boot. Nada mais é tocado.
ServerEvents.loaded(event => {
  FECHADURAS.forEach(f => {
    var r = abs(f.redstone)
    if (event.server.persistentData.getBoolean(scChavePendente(r))) fechar(event.server, r)
  })
})
