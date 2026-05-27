/**
 * Mock data for virtual printer testing
 */

const getTestReceipt = (type = 'HOTKEY') => `
      IDEAL WEB - TESTE
   -------------------------
   DATA: ${new Date().toLocaleString()}
   TIPO: TESTE DE ${type}
   
   ITEM                 VALOR
   -------------------------
   PRODUTO EXEMPLO      10,00
   TAXA ENTREGA          5,00
   
   TOTAL                15,00
   -------------------------
      TESTE BEM SUCEDIDO!
`;

module.exports = { getTestReceipt };
