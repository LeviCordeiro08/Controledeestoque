// Controle de estoque · papelaria
// Execute com: node estoque.js

// ---------- Funções ----------

// Função auxiliar (Etapa 3): validação usada pelas duas funções.
function dadosValidos(estoque, pedido) {
  return (
    Number.isInteger(estoque) && estoque >= 0 &&
    Number.isInteger(pedido) && pedido > 0
  );
}

// Há unidades suficientes para o pedido?
function podeAtenderPedido(estoque, pedido) {
  if (!dadosValidos(estoque, pedido)) {
    return "Quantidade inválida";
  }
  if (pedido <= estoque) {
    return true;
  }
  return false;
}

// Quantas unidades sobram após a venda? (Etapa 4: mínimo de 2 em estoque)
function estoqueAposVenda(estoque, pedido) {
  if (!dadosValidos(estoque, pedido)) {
    return "Quantidade inválida";
  }
  if (pedido > estoque) {
    return "Estoque insuficiente";
  }
  const saldo = estoque - pedido;
  if (saldo < 2) {
    return "Estoque mínimo atingido";
  }
  return saldo;
}

// ---------- Testes (Etapa 5) ----------
// Adaptação do modelo "esperado / obtido / PASSOU ou FALHOU".

let passaram = 0;
let falharam = 0;

function testar(descricao, entrada, esperado, obtido) {
  console.log("Teste:", descricao);
  console.log("  Entrada :", entrada);
  console.log("  Esperado:", esperado);
  console.log("  Obtido  :", obtido);
  if (obtido === esperado) {
    console.log("  PASSOU");
    passaram++;
  } else {
    console.log("  FALHOU");
    falharam++;
  }
  console.log("");
}

// podeAtenderPedido
testar(
  "pedido menor que o estoque",
  "podeAtenderPedido(10, 4)",
  true,
  podeAtenderPedido(10, 4)
);
testar(
  "pedido maior que o estoque",
  "podeAtenderPedido(3, 4)",
  false,
  podeAtenderPedido(3, 4)
);
testar(
  "entrada inválida (estoque como texto)",
  'podeAtenderPedido("10", 4)',
  "Quantidade inválida",
  podeAtenderPedido("10", 4)
);
testar(
  "regra nova não afeta podeAtenderPedido (sobraria 1 unidade)",
  "podeAtenderPedido(5, 4)",
  true,
  podeAtenderPedido(5, 4)
);

// estoqueAposVenda
testar(
  "saldo de 6 unidades",
  "estoqueAposVenda(10, 4)",
  6,
  estoqueAposVenda(10, 4)
);
testar(
  "pedido maior que o estoque",
  "estoqueAposVenda(3, 4)",
  "Estoque insuficiente",
  estoqueAposVenda(3, 4)
);
testar(
  "saldo de uma unidade",
  "estoqueAposVenda(5, 4)",
  "Estoque mínimo atingido",
  estoqueAposVenda(5, 4)
);
testar(
  "saldo de duas unidades",
  "estoqueAposVenda(5, 3)",
  2,
  estoqueAposVenda(5, 3)
);
testar(
  "entrada inválida (número decimal)",
  "estoqueAposVenda(2.5, 1)",
  "Quantidade inválida",
  estoqueAposVenda(2.5, 1)
);

// Caso adicional sugerido pela IA: pedido igual ao estoque.
// Cálculo do esperado: 4 > 4 é falso, então não é "Estoque insuficiente";
// saldo = 4 - 4 = 0; 0 < 2, então "Estoque mínimo atingido".
testar(
  "caso da IA: pedido igual ao estoque (saldo zero)",
  "estoqueAposVenda(4, 4)",
  "Estoque mínimo atingido",
  estoqueAposVenda(4, 4)
);
testar(
  "caso da IA: pedido igual ao estoque em podeAtenderPedido",
  "podeAtenderPedido(4, 4)",
  true,
  podeAtenderPedido(4, 4)
);

console.log("Resumo:", passaram, "passaram,", falharam, "falharam, total", passaram + falharam);
