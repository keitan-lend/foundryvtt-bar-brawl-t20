# Bar Brawl (Fork T20)

Módulo para o **Foundry VTT** que permite colocar **quantas barras você quiser** nos tokens (PV, PM, Defesa,
munição...) e escolher a aparência, a posição e quem pode ver cada uma.

Ajustado para **Tormenta 20 1.6.2** no **Foundry VTT v14**. É um fork do
[Bar Brawl original](https://gitlab.com/woodentavern/foundryvtt-bar-brawl), de Adrian Haberecht.

## Instalação

No Foundry, abra **Add-on Modules → Install Module**, cole o endereço abaixo em **Manifest URL** e instale:

```
https://raw.githubusercontent.com/keitan-lend/foundryvtt-bar-brawl-t20/main/src/module.json
```

Depois, ative o módulo dentro do seu mundo.

## O que dá para fazer

- Adicionar várias barras por token, não só as duas do Foundry.
- Usar o **Estilo Roll20**: barras em pílula, acima do token.
- Mostrar **quadrados de valor** para atributos que têm só um número, como a Defesa.
- Definir **barras padrão**, aplicadas automaticamente a toda ficha nova.
- Escolher quem vê cada barra: mestre, dono do token ou todos.

## Primeiros passos

1. Abra a configuração do token e vá até a aba **Recursos**.
2. Clique em **Adicionar Recurso**.
3. Em **Atributo**, escolha o que a barra vai mostrar (PV, PM etc.). Use **Personalizado** para digitar os
   valores à mão.
4. Escolha as cores, a posição e a visibilidade, e salve.

## Temas das barras

![Comparação dos temas](images/temas.png)

*Ilustração gerada fora do Foundry.*

O mestre escolhe o tema em **Configurar Opções → Bar Brawl → Tema das barras**. Ele vale para toda a mesa.

| Tema | Como fica |
| --- | --- |
| **Original** (padrão) | Visual clássico do Bar Brawl. Cada barra fica na posição que você configurou. |
| **Estilo Roll20** | Pílulas acima do token, sem fundo, com texto `99/103`. A primeira barra da lista fica no topo. |
| **Personalizado** | Você monta o visual com as opções abaixo. |

No **Estilo Roll20**, as cores seguem a ordem das barras (vermelho, azul, cinza) e um **+** aparece quando o
valor passa do máximo.

As opções que começam com **Tema:** só valem no tema **Personalizado**:

| Opção | Escolhas |
| --- | --- |
| Todas acima do token | Ligado ou desligado |
| Formato | Pílula, cantos arredondados ou reto |
| Fundo | Transparente, escuro ou claro |
| Borda | Sem borda, fina ou grossa |
| Preenchimento | Sólido ou com brilho |
| Cores | Paleta Roll20 ou as cores de cada barra |
| Espaço entre barras | 0 a 8 pixels |
| Tamanho do texto | 60% a 130% |
| Marcador "+" | Ligado ou desligado |

Barras que usam imagens próprias continuam com as imagens, em qualquer tema.

## Barras padrão para fichas novas

Para não configurar token por token:

1. Monte as barras em um token.
2. Clique em **Salvar em...**
3. Escolha **Token Padrão** (todas as fichas) ou o padrão de um tipo de ator (por exemplo, só personagens).
   Essas duas opções são exclusivas do mestre.

Toda ficha **criada a partir daí** já vem com essas barras. Fichas que já existem não mudam: nelas, use
**Carregar de...** na configuração do token.

## Quadrado de valor

Se o atributo tem só um número, sem máximo (como a Defesa), ele aparece como um quadrado com o valor, junto
da etiqueta que você definir.

## Opções de cada barra

| Opção | Para que serve |
| --- | --- |
| Atributo | O que a barra mostra |
| Cores (mín./máx.) | A cor muda aos poucos entre vazia e cheia |
| Posição | Lado do token, por dentro ou por fora |
| Visibilidade | Sempre, ao passar o mouse, quando selecionado ou nunca |
| Esconder barra | Quando cheia, vazia, em combate ou fora de combate |
| Esconder HUD | Remove o campo da barra do menu do token |

Use as setas no cabeçalho de cada barra para mudar a ordem.

### Configurações avançadas

| Opção | Para que serve |
| --- | --- |
| Etiqueta personalizada | Texto fixo na barra, como "PV" |
| Etiqueta | Mostrar fração, porcentagem ou nenhum número |
| Recuo | Encurta a barra pela esquerda ou direita (valor negativo alarga) |
| Compartilhar altura | Coloca duas barras na mesma linha |
| Ignorar limites | Permite valores abaixo de 0 ou acima do máximo em barras personalizadas |
| Inverter valores | 0 aparece cheio e o máximo vazio (útil para ferimentos) |
| Inverter direção | A barra enche no sentido contrário |
| Aproximação | Mostra o valor em partes, sem revelar o número exato |
| Primeiro plano e fundo | Usa suas próprias imagens na barra |
| Opacidade | Deixa a barra mais ou menos transparente |

## Opções gerais do módulo

| Opção | Para que serve | Vale para |
| --- | --- | --- |
| Tema das barras e opções **Tema:** | Aparência das barras | Toda a mesa |
| Esconder Barras Hostis | Jogadores não veem barras de inimigos | Toda a mesa |
| Estilo da Barra | Espessura e borda no tema Original | Cada usuário |
| Etiqueta da Barra | Número exibido. Nos temas, "Nenhum" mostra a fração | Cada usuário |
| Multiplicador de Altura | Aumenta ou diminui a altura das barras | Cada usuário |
| HUD Compacta | Campos menores no menu do token | Cada usuário |
| Barras Renderizadas em Cache | Pode melhorar o desempenho, com texto menos nítido | Cada usuário |

## Para desenvolvedores

As barras ficam em `flags.barbrawl.resourceBars` no token. A API está disponível em `window.BarBrawlApi`; veja
a [documentação da API](API.md) (em inglês).

O fork é sincronizado toda semana com o projeto original (`.github/workflows/sync-upstream.yml`). As releases
são publicadas ao enviar uma tag `v*` (`.github/workflows/release.yml`).

## Créditos e licença

Bar Brawl foi criado por [Adrian Haberecht](https://gitlab.com/woodentavern/foundryvtt-bar-brawl). Este fork é
mantido por [Lucas Henrique Muniz](https://github.com/keitan-lend). Consulte o arquivo [LICENSE](LICENSE).
