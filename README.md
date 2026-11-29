# Calculadora de IMC

Página simples em HTML, CSS e JavaScript puro para calcular o Índice de Massa Corporal (IMC).

## Como executar

1. Clone este repositório ou baixe seus arquivos.
2. Abra o arquivo `index.html` em um navegador moderno.
3. Informe o peso em quilogramas e a altura em metros.
4. Clique em **Calcular IMC**.

Não há dependências, instalação ou servidor obrigatório.

## Validação

- Os dois campos são obrigatórios.
- Peso aceito: entre 1 e 500 kg.
- Altura aceita: entre 0,5 e 2,5 m.
- Números podem usar ponto ou vírgula como separador decimal; sinais,
  notação científica e hexadecimal são rejeitados.
- O resultado é exibido com duas casas decimais.

## Verificação da lógica

Para executar os testes unitários da lógica (requer Node.js 18 ou superior):

```bash
node --test tests/
```

Os testes usam apenas o executor nativo do Node, sem dependências externas.
