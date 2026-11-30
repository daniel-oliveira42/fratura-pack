# Pack Crônicas da Fratura (packwiz)

Esta pasta é o modpack em formato packwiz: `pack.toml`, `index.toml` e um `.pw.toml` por mod.
São 57 entradas: 51 vêm do Modrinth, 5 da CurseForge e 1 é o jar do ServidorCore dentro de `mods/`.
O Simply Tooltips só vai para o cliente.

## Hospedar
Suba esta pasta em qualquer lugar que sirva arquivos por HTTP(S), por exemplo um repositório no GitHub (pelo link raw) ou o próprio servidor.
A URL do pack é o endereço do `pack.toml`.

## Servidor
Coloque `packwiz-installer-bootstrap.jar` na pasta do servidor. Antes de iniciar o servidor, rode:

    java -jar packwiz-installer-bootstrap.jar -g -s server <URL>/pack.toml

O comando baixa, atualiza e remove mods até a pasta bater com o pack. Os mods só de cliente ficam de fora.

## Jogadores (Prism Launcher ou MultiMC)
1. Crie uma instância Forge 1.20.1-47.4.10.
2. Coloque `packwiz-installer-bootstrap.jar` em `.minecraft/`.
3. Em Configurações > Comandos personalizados > Pre-launch, use:

       "$INST_JAVA" -jar packwiz-installer-bootstrap.jar <URL>/pack.toml

O jogo se atualiza sozinho a cada abertura. Para distribuir, exporte a instância uma vez e mande o .zip.

## Mudar o pack (com o binário packwiz)
- Adicionar mod: `packwiz modrinth add <slug>` ou `packwiz curseforge add <slug>`.
- Atualizar tudo: `packwiz update --all`.
- Remover: `packwiz remove <nome>`.
- Depois de qualquer mudança: `packwiz refresh`, e suba de novo.

## Configs
Desde a versão com o ServidorCore 0.4.1 (revisado na 0.4.2), o pack leva:
- `kubejs/server_scripts/`: tags de classe, Era, cultivo e minério regional; receitas removidas ou trocadas; fechaduras do subsolo.
- `defaultconfigs/create-server.toml`: Mechanical Crafter, Mixer e Press sem receitas comuns (só a classe fabrica).
- `defaultconfigs/toms_storage-server.toml`: terminal sem fio com alcance 16 e sem ligação por sinalizador.
- `config/lightmanscurrency-common.txt`: sem Coin Mint, sem moedas em baú ou drop de mob e sem recompensa de login (`startingRewards=false`).

Os arquivos em `defaultconfigs/` só valem para um mundo NOVO. Num mundo que já existe, copie os dois
para `<mundo>/serverconfig/` com o servidor desligado. Se esquecer, o ServidorCore avisa no boot
("REGRAS OBRIGATORIAS AUSENTES", com o valor esperado e o encontrado) e só deixa a staff entrar até corrigir.
Quem não é op e já estava online é desconectado. Depois de corrigir o arquivo, reinicie o servidor: é no boot
que a sentinela confere de novo e libera o login.

Em `kubejs/server_scripts/fratura_fechaduras.js`, troque `BASTIAO = {x, y, z}` pela posição onde o Bastião foi colado.

## Banca de Compra da Companhia (primeira moeda, R-11)

Com a Mint, o loot e a recompensa de login desligados, esta banca é a única forma de um jogador sem nada conseguir a primeira moeda. Ela **compra** itens básicos e paga 1 moeda de ferro por lote. Não vende nada.

### Critério

- **É uma torneira pequena, não um salário.** Ela paga a passagem do ônibus, não o aluguel. O teto diário cobre cerca de uma viagem e meia de Pedra. A renda de verdade vem do comércio entre jogadores e dos contratos (Fase 6).
- **O teto é por jogador e por dia, e é ele que segura o equilíbrio.** O preço por lote importa pouco. Automação (Create serrando árvore, gerador de pedra, fazenda de trigo) só economiza os 30 minutos do dia. Não multiplica a emissão.
- **Só itens que qualquer quadrante tem e que se juntam à mão.** Nada exclusivo de quadrante (zinco, café, cacau, arroz, tomate, sourceberry), para não fixar preço no que deve ser comércio entre quadrantes. Nada derivado de pedregulho (pedra, cascalho, sílex, areia), porque o gerador de pedra do Create é a automação mais barata do jogo. Nada de metal nem de drop de farm de mob, que alimentam progressão e contratos.
- **Cada lote leva cerca de 10 minutos à mão, com ferramenta de pedra.** Taxa alvo: 1 cobre por minuto.
- **Paga em ferro, não em cobre.** A Pedra cobra moedas de ferro no inventário. Pagando 1 ferro por lote, o jogador novo não precisa de ATM para trocar cobre.

### Tabela (unidade: cobre; 1 ferro = 10 cobres; Pedra = 2 ferros = 20 cobres)

| Item comprado | Lote | Paga | Por que este item |
|---|---|---|---|
| Tronco de carvalho | 64 | 1 ferro | Existe em quase todo bioma; com machado de pedra, 64 troncos levam uns 10 minutos. |
| Trigo | 64 | 1 ferro | Primeira fazenda de todo jogador; pede um ciclo de crescimento e não pode ser despejado no primeiro dia. |
| Carvão | 32 | 1 ferro | Primeira mineração; não é minério regional. |
| Couro | 16 | 1 ferro | Caça; puxa o jogador para fora da base. |
| Bola de argila | 64 | 1 ferro | Coleta perto de água; o Create não a produz a partir de pedregulho. |

### Regras da banca (Trade Rules do Lightman's)

- **Por troca:** `Player Trade Limit` = 1 por jogador, tempo de 24 h. Força variedade: ninguém faz o dia com um item só.
- **Na banca inteira:** `Player Trade Limit` = 3 por jogador, tempo de 24 h. São no máximo 3 ferros (30 cobres) por jogador por dia.

### Números

- Por jogador: no máximo 30 cobres por dia (cerca de 30 minutos de coleta) e 210 por semana. Dá 10 viagens e meia de Pedra por semana.
- Por clã de 4: no máximo 120 cobres por dia.
- No servidor: no máximo 30 × jogadores ativos por dia. Com 20 jogadores, 600 cobres por dia (60 ferros) e 4.200 por semana.
- Ralo de referência: uma viagem de Pedra custa 20 cobres. Quem viaja 1 vez por dia gasta 140 por semana, então a torneira deixa sobrar só uns 70 cobres por semana. Pouco para pesar no pilar Economia, que mede a média do saldo.
- **Contratos da Companhia (Fase 6, ServidorCore 0.5.0):** pagam 3 a 4 cobres por minuto de esforço (3 a 4 vezes a banca), com teto de ~780 ferros por semana no servidor. Assim a banca segue sendo o piso e não vira a renda principal. Itens de contrato nunca entram nesta tabela (M12). Detalhes no README do ServidorCore.

### Como montar (staff, uma vez, no Bastião)

1. `/lcadmin toggleadmin` para entrar no modo admin do Lightman's.
2. Coloque uma banca de itens (Item Trader) no Bastião. Em Configurações, nomeie "Companhia: Compra" e ligue **Creative** (estoque e dinheiro infinitos).
3. Para cada linha da tabela, crie uma troca do tipo **Purchase** com o item, a quantidade e o preço de 1 moeda de ferro. Em cada troca, adicione a regra `Player Trade Limit` (1, 24 h).
4. Nas regras da banca, adicione `Player Trade Limit` (3, 24 h).
5. `/lcadmin toggleadmin` de novo para sair do modo admin. Teste com um jogador comum (roteiro de ensaio, seção "Primeira moeda").
6. Depois de testada, use a aba **Persistent** da banca para gravá-la em `config/lightmanscurrency/PersistentTraders.json`. Mande o arquivo para entrar no pack: assim a banca passa a valer em todo mundo novo, sem montar à mão. Confira no ensaio se a banca persistente continua no bloco ou aparece só no terminal (`/lcterminal`).

Os passos 2 a 6 seguem a interface do Lightman's 2.3.0.6. Os nomes vêm do código do mod, mas não foram vistos na tela. Se algum não bater, anote no ensaio.
