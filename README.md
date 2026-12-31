# ⚔️ Bar Brawl — Fork Tormenta20

### Mais informações na tela. Mais controle sobre seus tokens. Mais liberdade para organizar sua mesa!

O **Bar Brawl T20** é uma versão adaptada do módulo Bar Brawl para o Foundry VTT, preparada para funcionar com **Tormenta20**.

Com ele, você deixa de ficar limitado às duas barras tradicionais do Foundry e passa a controlar como os recursos dos tokens são apresentados: pontos de vida, pontos de mana, defesa, munição e qualquer outro atributo que queira acompanhar.

Personalize cores, formatos, posições, etiquetas e visibilidade. Configure padrões para suas fichas e deixe os tokens da sua campanha com a aparência que combina com sua mesa!

## ❤️ O que você pode fazer?

### 📊 Quantas barras sua aventura precisar

Não fique limitado às barras tradicionais do Foundry!

- Adicione várias barras de recursos ao mesmo token.
- Escolha quais atributos cada barra deve representar.
- Utilize atributos do sistema ou crie valores personalizados.
- Organize as barras na ordem que preferir.
- Defina cores, etiquetas e posições individualmente.

Acompanhe PV, PM, Defesa e outros recursos importantes sem precisar abrir a ficha de cada personagem.

### 🎨 Escolha a aparência das barras

O módulo oferece três temas para personalizar a apresentação dos recursos:

**Original**

O visual clássico do Bar Brawl. Cada barra aparece na posição configurada para o token.

**Estilo Roll20**

Barras em formato de pílula acima do token, sem fundo, com valores apresentados no formato `99/103`.

As cores seguem a ordem das barras e um indicador `+` aparece quando o valor ultrapassa o máximo.

**Personalizado**

Monte sua própria apresentação, escolhendo:

- Barras acima do token ou em suas posições individuais.
- Formato de pílula, cantos arredondados ou reto.
- Fundo transparente, escuro ou claro.
- Borda ausente, fina ou grossa.
- Preenchimento sólido ou com brilho.
- Paleta de cores Roll20 ou cores individuais.
- Espaçamento entre barras.
- Tamanho do texto.
- Exibição do marcador `+`.

Barras que utilizam imagens próprias continuam exibindo suas imagens em qualquer tema.

### 🛡️ Atributos que não possuem máximo também aparecem!

Alguns atributos não funcionam como uma barra tradicional de valor atual e máximo.

A Defesa é um exemplo: normalmente existe apenas um número, sem uma quantidade máxima para preencher.

No Bar Brawl T20, esses atributos podem ser exibidos como um **quadrado de valor**, acompanhado da etiqueta configurada.

Assim, informações importantes não ficam escondidas só porque não possuem um valor máximo!

### 👁️ Você decide quem pode ver cada barra

Nem todo recurso precisa ser público!

Configure a visibilidade de cada barra de acordo com a necessidade da campanha:

- Sempre visível.
- Visível ao passar o mouse.
- Visível quando o token estiver selecionado.
- Nunca visível.

Também é possível controlar a exibição para Mestre, proprietário do token e demais jogadores.

E, se quiser manter os recursos dos inimigos em segredo, existe uma configuração geral para esconder as barras de tokens hostis dos jogadores.

### ⚙️ Configure uma vez e reutilize!

Não precisa configurar cada personagem manualmente.

O Mestre pode definir padrões de barras para:

- Todos os novos personagens e fichas.
- Um tipo específico de ator, como personagens.

Para isso, basta configurar as barras em um token e utilizar **Salvar em...** para armazenar a configuração desejada.

As novas fichas criadas passam a receber automaticamente o padrão correspondente.

As fichas que já existem não são alteradas automaticamente: para elas, utilize **Carregar de...** na configuração do token.

---

## 🎲 Primeiros passos

### Adicionando uma barra

1. Abra a configuração do token.
2. Acesse a aba **Recursos**.
3. Clique em **Adicionar Recurso**.
4. Em **Atributo**, escolha o recurso que deseja acompanhar, como PV ou PM.
5. Se preferir, escolha **Personalizado** para informar os valores manualmente.
6. Configure cores, posição, etiqueta e visibilidade.
7. Salve as alterações.

Você pode adicionar quantas barras precisar e reorganizá-las usando as setas no cabeçalho de cada barra.

### Escolhendo o tema

O Mestre pode selecionar o tema em:

**Configurar Opções → Bar Brawl → Tema das barras**

A escolha do tema e suas opções de personalização são aplicadas para toda a mesa.

---

## 🧰 Personalização avançada

Além das opções visuais básicas, cada barra possui configurações adicionais.

| Opção | O que faz |
|---|---|
| Etiqueta personalizada | Adiciona um texto fixo, como PV, PM ou Defesa. |
| Etiqueta | Define se o valor aparece como fração, porcentagem ou sem número. |
| Recuo | Ajusta o comprimento da barra pela esquerda ou direita. |
| Compartilhar altura | Permite colocar duas barras na mesma linha. |
| Ignorar limites | Permite valores abaixo de zero ou acima do máximo em barras personalizadas. |
| Inverter valores | Faz com que zero apareça cheio e o máximo vazio. |
| Inverter direção | Altera o sentido em que a barra é preenchida. |
| Aproximação | Apresenta o valor em segmentos, sem revelar o número exato. |
| Primeiro plano e fundo | Permite utilizar imagens próprias na barra. |
| Opacidade | Ajusta a transparência da barra. |

Também é possível ocultar barras quando estiverem cheias, vazias, durante o combate ou fora dele.

---

## ⚙️ Configurações gerais

O módulo possui opções que afetam toda a mesa e outras que são individuais para cada usuário.

| Configuração | Aplicação |
|---|---|
| Tema das barras | Toda a mesa |
| Opções do tema personalizado | Toda a mesa |
| Esconder barras hostis | Toda a mesa |
| Estilo da barra | Cada usuário |
| Etiqueta da barra | Cada usuário |
| Multiplicador de altura | Cada usuário |
| HUD compacta | Cada usuário |
| Barras renderizadas em cache | Cada usuário |

A opção de HUD compacta reduz o tamanho dos campos no menu do token.

O cache de renderização pode melhorar o desempenho, embora possa deixar o texto menos nítido.

---

## 📦 Instalação

### Pelo Manifest URL (recomendado)

1. Abra o Foundry VTT.
2. Acesse **Add-on Modules**.
3. Clique em **Install Module**.
4. Cole o endereço abaixo no campo **Manifest URL**:

   `https://raw.githubusercontent.com/keitan-lend/foundryvtt-bar-brawl-t20/main/src/module.json`

5. Clique em **Install**.
6. Ative o módulo nas configurações da sua campanha.

### Instalação manual

1. Acesse o [repositório do Bar Brawl T20](https://github.com/keitan-lend/foundryvtt-bar-brawl-t20).
2. Baixe o código-fonte pelo botão **Code → Download ZIP** ou obtenha uma versão publicada na página de [Releases](https://github.com/keitan-lend/foundryvtt-bar-brawl-t20/releases).
3. Extraia os arquivos para a pasta `Data/modules/bar-brawl-t20` da instalação do Foundry VTT.
4. Confira se o arquivo `module.json` está dentro da pasta `src`, conforme a estrutura do projeto, e se a instalação corresponde ao pacote preparado para o Foundry.
5. Reinicie o Foundry VTT, caso ele já estivesse aberto.
6. Ative o módulo nas configurações da campanha.

---

## 📌 Compatibilidade

- **Foundry VTT:** versão 14.
- **Sistema:** Tormenta20, versão 1.6.7.

Este projeto é um fork do Bar Brawl original, com adaptações para o sistema Tormenta20 e correções específicas para sua utilização no Foundry VTT v14.

---

## 🧑‍💻 Para desenvolvedores

O Bar Brawl T20 mantém a API do módulo original, permitindo que outros módulos consultem e utilizem informações das barras dos tokens.

As configurações das barras são armazenadas em:

`flags.barbrawl.resourceBars`

A API fica disponível em:

`window.BarBrawlApi`

Entre as funções disponíveis estão:

- `getBars`: recupera todas as barras de um token.
- `getBar`: recupera uma barra específica.
- `getActualBarValue`: calcula os valores atuais e máximos de uma barra.
- `isBarVisible`: verifica se uma barra deve estar visível.

Para mais informações, consulte a [documentação da API](https://github.com/keitan-lend/foundryvtt-bar-brawl-t20/blob/main/API.md).

---

## 🔄 Atualizações e manutenção

Este fork acompanha o desenvolvimento do Bar Brawl original.

O repositório possui uma rotina automatizada de sincronização com o projeto original, executada semanalmente por meio do GitHub Actions.

As versões deste fork também incluem adaptações e correções específicas para Tormenta20 e Foundry VTT.

---

## 🙏 Créditos e licença

O Bar Brawl original foi desenvolvido por **Adrian Haberecht**.

Este fork é mantido por **Lucas Henrique Muniz**, com adaptações voltadas ao Tormenta20 e ao Foundry VTT v14.

O projeto utiliza a licença **LGPL-3.0**. Consulte o arquivo [LICENSE](https://github.com/keitan-lend/foundryvtt-bar-brawl-t20/blob/main/LICENSE) para conhecer os termos de utilização e distribuição.

- [Projeto original](https://gitlab.com/)

---

## 🗡️ Projeto

- [Repositório no GitHub](https://github.com/keitan-lend/foundryvtt-bar-brawl-t20)
- [Releases e atualizações](https://github.com/keitan-lend/foundryvtt-bar-brawl-t20/releases)
- [Documentação da API](https://github.com/keitan-lend/foundryvtt-bar-brawl-t20/blob/main/API.md)

Encontrou algum problema ou tem uma sugestão de melhoria? Abra uma [issue no GitHub](https://github.com/keitan-lend/foundryvtt-bar-brawl-t20/issues)!

**Que seus tokens tenham barras suficientes para acompanhar até os maiores desafios de Arton!** ⚔️