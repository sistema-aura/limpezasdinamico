import { expect, test } from "bun:test";
import { dadosLinha } from "./dados";

const linha = {
  predio: { id: "predio-teste", fornecedor_id: "fornecedor-teste", pagamento_padrao: "transferencia" },
  valor: 80,
  pagamento: "numerario",
  habitual: "transferencia",
  pago: false,
  pagoEm: null,
  lancadaEm: "2026-12-01T10:00:00.000Z",
  observacoes: "Despesa já lançada",
};

test("marcar um prédio como pago mantém o método escolhido só para esse mês", () => {
  const dados = dadosLinha(linha, { pago: true });
  expect(dados.predio_id).toBe("predio-teste");
  expect(dados.estado).toBe("numerario");
  expect(dados.pagamento).toBe("numerario");
  expect(Number.isNaN(Date.parse(dados.pago_em))).toBe(false);
  expect(linha.predio.pagamento_padrao).toBe("transferencia");
});

test("marcar pago preserva valor, observações e lançamento da despesa do prédio", () => {
  const dados = dadosLinha(linha, { pago: true });
  expect(dados.valor).toBe(80);
  expect(dados.observacoes).toBe("Despesa já lançada");
  expect(dados.lancada_em).toBe("2026-12-01T10:00:00.000Z");
});