# Registro · Controle de estoque da papelaria - AV2 CODING 

# Etapa 1 · Diagnóstico (`diagnostico.js`)

# Execução 1: `catch` vazio
- Comando: `node diagnostico.js`
- **Terminal: nada apareceu.** O programa terminou sem mensagem e com código de saída 0, como se tivesse dado certo.

# Execução 2: `console.error(erro)` dentro do `catch`
- Terminal:
  ```
  TypeError: valor.toFixed is not a function
      at exibirNumero (diagnostico.js:2:16)
      at Object.<anonymous> (diagnostico.js:6:15)
  ```
- Na pilha de erro, a falha está na **linha 2**, dentro de `exibirNumero` (`valor.toFixed(0)`). Ela foi chamada pela **linha 6**, em `exibirNumero("5")`.

# Hipótese da IA para a causa
Enviei à IA o código e a mensagem do terminal. A hipótese devolvida foi:
> `toFixed` é um método de números (`Number.prototype`). O valor `"5"` é uma **string**, e strings não têm `toFixed`. Por isso `valor.toFixed` é `undefined` e chamá-lo lança `TypeError`. A quantidade chegou como texto, e o código assumiu que seria número.

# Verificação da hipótese: `console.log(typeof valor)`
| Chamada | `typeof valor` | Resultado |
|---|---|---|
| `exibirNumero("5")` | `string` | `TypeError: valor.toFixed is not a function` |
| `exibirNumero(5)` | `number` | `5` |

A única diferença entre as duas chamadas é o tipo do argumento. Isso confirma a hipótese.

# Causa do erro inicial
`exibirNumero` chama `toFixed`, que só existe em números, com um argumento do tipo `string` (`"5"`). O JavaScript não converte a string sozinho e lança um `TypeError`.

# Por que a primeira execução ficou silenciosa
O `TypeError` foi lançado dentro do `try` e capturado pelo `catch`. Como o `catch` estava **vazio**, o erro foi engolido: nada foi impresso e o programa seguiu como se nada tivesse acontecido, com código de saída 0. O erro existia, mas ninguém foi avisado. Um `catch` vazio esconde o problema e atrasa o diagnóstico. Com `console.error(erro)` a mensagem e a pilha apareceram e apontaram a linha exata.

Lição para as próximas etapas: entradas como `"5"` não podem ser tratadas como números. Por isso a Etapa 2 valida o tipo com `Number.isInteger`.

---

# Etapa 2 · Implementação (`estoque.js`)

Regras de entrada: `estoque` deve ser inteiro ≥ 0 e `pedido` deve ser inteiro > 0. Qualquer argumento inválido retorna `"Quantidade inválida"`. A validação usa `Number.isInteger`, que retorna `false` para `"5"` e para `2.5`.

- `podeAtenderPedido(estoque, pedido)`: valida primeiro; retorna `true` se `pedido <= estoque`, senão `false`.
- `estoqueAposVenda(estoque, pedido)`: valida; se `pedido > estoque`, retorna `"Estoque insuficiente"`; senão retorna `estoque - pedido`.

# Conferência da primeira versão (saídas guardadas)
| Chamada | Esperado | Obtido |
|---|---|---|
| `podeAtenderPedido(10, 4)` | `true` | `true` |
| `podeAtenderPedido(3, 4)` | `false` | `false` |
| `podeAtenderPedido("10", 4)` | `"Quantidade inválida"` | `Quantidade inválida` |
| `estoqueAposVenda(10, 4)` | `6` | `6` |
| `estoqueAposVenda(3, 4)` | `"Estoque insuficiente"` | `Estoque insuficiente` |
| `estoqueAposVenda(5, 4)` | `1` | `1` |

# Etapa 3 · Refatoração

- **Validação repetida identificada:** o mesmo bloco de `if` (`Number.isInteger(...)`, `estoque < 0`, `pedido <= 0`) aparecia nas duas funções.
- **Validação extraída:**
  ```js
  function dadosValidos(estoque, pedido) {
    return (
      Number.isInteger(estoque) && estoque >= 0 &&
      Number.isInteger(pedido) && pedido > 0
    );
  }
  ```
  Nas duas funções, o início passou a ser `if (!dadosValidos(estoque, pedido)) { return "Quantidade inválida"; }`. A mensagem continua a mesma.
- **Comparação:** rodei os mesmos seis testes e comparei com as saídas da primeira versão usando `diff`. As saídas ficaram **idênticas**.

## Etapa 4 · Nova regra: estoque mínimo após a venda

`estoqueAposVenda` agora valida os argumentos, mantém `"Estoque insuficiente"` quando faltam unidades, calcula o saldo e retorna `"Estoque mínimo atingido"` se o saldo for menor que 2. Se o saldo for 2 ou mais, retorna o saldo. `podeAtenderPedido` não mudou.

# Teste escrito e rodado ANTES da mudança
```
Esperado Estoque mínimo atingido
Obtido 1
FALHOU
```
Falhou como previsto, porque a função ainda devolvia o saldo bruto.

# Depois da mudança
```
Esperado Estoque mínimo atingido
Obtido Estoque mínimo atingido
PASSOU
```

# Antes e depois
| Chamada | Antes | Depois |
|---|---|---|
| `estoqueAposVenda(5, 4)` | `1` | `"Estoque mínimo atingido"` |
| `estoqueAposVenda(5, 3)` | `2` | `2` |
| `estoqueAposVenda(3, 4)` | `"Estoque insuficiente"` | `"Estoque insuficiente"` |
| `estoqueAposVenda(10, 4)` | `6` | `6` |
| `podeAtenderPedido(5, 4)` | `true` | `true` |

Só o caso `(5, 4)` mudou, que era o objetivo. Os demais casos anteriores continuaram iguais.

# Etapa 5 · Testes

`node estoque.js` executa **11 testes** das duas funções, mostrando entrada, esperado, obtido e `PASSOU` ou `FALHOU`. Resultado final: **11 passaram, 0 falharam**.

Casos obrigatórios cobertos:
- entrada inválida: `podeAtenderPedido("10", 4)` e `estoqueAposVenda(2.5, 1)`
- pedido maior que o estoque: `podeAtenderPedido(3, 4)` e `estoqueAposVenda(3, 4)`
- saldo de uma unidade: `estoqueAposVenda(5, 4)` retorna `"Estoque mínimo atingido"`
- saldo de duas unidades: `estoqueAposVenda(5, 3)` retorna `2`

# Caso adicional sugerido pela IA
- **Sugestão da IA:** testar o limite em que o pedido é **igual** ao estoque, `estoqueAposVenda(4, 4)` e `podeAtenderPedido(4, 4)`. É um caso de fronteira que costuma revelar erro de `<` no lugar de `<=`.
- **Resultado esperado, calculado por mim antes de rodar:**
  - `podeAtenderPedido(4, 4)`: `4 <= 4` é verdadeiro, então `true`.
  - `estoqueAposVenda(4, 4)`: `4 > 4` é falso, então não é "Estoque insuficiente". O saldo é `4 - 4 = 0`, e `0 < 2` leva a `"Estoque mínimo atingido"`.
- **Execução:** os dois casos retornaram exatamente o esperado e **PASSARAM**.

---

# Avaliação das sugestões da IA

| Sugestão da IA | Evidência usada para avaliar | Conclusão |
|---|---|---|
| Hipótese: `"5"` é string e strings não têm `toFixed` | `console.log(typeof valor)` mostrou `string` para `"5"` e `number` para `5`; só `"5"` lançou `TypeError` | Confirmada pela execução |
| Caso de fronteira: pedido igual ao estoque | Calculei o esperado à mão (`true` e `"Estoque mínimo atingido"`) e executei: os dois resultados bateram | Aceita e mantida na suíte |

Não aceitei nenhuma sugestão sem conferir: cada uma foi verificada com saída real do terminal.
