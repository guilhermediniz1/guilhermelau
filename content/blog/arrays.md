---
title: "estruturas de dados - arrays"
date: "2023-07-26"
createdAt: 1690340400
category:
    - tech
    - data structure
description: "começando a série sobre as principais estruturas de dados, hoje falarei sobre os famosos arrays."
media: "/posts-img/estruturas-de-dados-01-g.jpg"
---

::date
26 de julho, 2023
::

# arrays

::description
começando a série sobre as principais estruturas de dados, hoje falarei sobre os famosos arrays.
::

## introdução

se você já se aventurou pelos campos da programação de alguma forma, já
deve ter visto alguma coisa sobre **arrays**, também conhecidos como
**vetores unidimensionais**. hoje vamos falar um pouco sobre eles e entender
os principais fundamentos e conceitos por trás de sua implementação.

os arrays são a estrutura de dados mais básica que temos e eles também servem como
base para a implementação de muitas outras estruturas. mas como é um array? para
que ele serve?

## fundamentos

por se tratarem da estrutura de dados mais simples que possuímos, a sua
implementação também é bastante simples. a estrutura básica de um array consiste
em um espaço de memória contígua, alocada especificamente para aquele array.
como exemplo, vamos criar um array de inteiros (int) com 6 posições.
de forma ilustrativa, teríamos algo semelhante a isso:

::array-diagram{:values='[null, null, null, null, null, null]' start="0x7f2840"}
::

mas qual a lógica por trás disso? o fato de um array ser contíguo na memória
é o que nos permite acessar uma posição diretamente pelo seu índice, o que é uma
baita vantagem. em compensação, o array tem tamanho fixo: precisa ser declarado
previamente e, mesmo que você não use todas as posições, a memória é reservada
do mesmo jeito. não vamos entrar no mérito de arrays alocados dinamicamente agora.

## atribuindo ou acessando o valor de uma posição

como mencionei, por ser alocado de forma contígua na memória, o array nos permite
acessar suas posições de forma direta, com complexidade `O(1)`. mas como isso
funciona exatamente?

vamos tomar como exemplo o array de 6 posições mostrado anteriormente e demonstrar
uma inserção e uma leitura:

```cpp [main.cpp]
#include <iostream>

int main() {
    int array[6]; // declaração

    array[3] = 8; // inserção

    std::cout << array[3] << std::endl; // leitura

    return 0;
}
```

agora nosso modelo estaria da seguinte forma:

::array-diagram{:values='[null, null, null, 8, null, null]' start="0x7f2840"}
::

e, consequentemente, o valor exibido na saída seria o `8` que acabamos de inserir.

mas como o programa sabe onde é a posição 3? como ele consegue ir direto ao
ponto? parece mágica, mas é só matemática. antes, alguns conceitos básicos:

- estamos lidando com um array de inteiros
- um inteiro ocupa 4 bytes (isso explica por que a diferença entre os endereços
  na imagem é sempre 4)

ao declararmos um array, temos a sua posição inicial na memória, `0x7f2840`, que
corresponde ao índice 0, e a quantidade de posições que ele terá. a partir dessas
informações, é possível calcular o deslocamento para qualquer operação:

```
deslocamento             = 3 × 4 = 12 (0xc)
posição inicial          = 0x7f2840 (8333376)
posição inicial + desloc = 0x7f284c (8333388)
```

somando a posição inicial ao deslocamento, chegamos ao endereço exato que
precisamos acessar:

::array-diagram{:values='[null, null, null, 8, null, null]' start="0x7f2840" :highlight="3"}
::

é por isso que acessar uma posição pelo seu índice tem custo `O(1)`.

## conclusão

basicamente, estes são os pontos-chave de um array. eles aparecem em diferentes
cenários no dia a dia da programação e servem de base para algumas das
estruturas de dados que vamos ver em breve.
