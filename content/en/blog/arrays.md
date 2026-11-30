---
title: "data structures - arrays"
date: "2023-07-26"
createdAt: 1690340400
category:
    - tech
    - data structure
description: "kicking off a series on the main data structures, today i'll talk about the famous arrays."
media: "/posts-img/estruturas-de-dados-01-g.jpg"
---

::date
jul 26, 2023
::

# arrays

::description
kicking off a series on the main data structures, today i'll talk about the famous arrays.
::

## introduction

if you've ventured into programming in any way, you've probably come across
**arrays**, also known as **one-dimensional vectors**. today we'll talk a bit
about them and go through the main fundamentals and concepts behind how they
are implemented.

arrays are the most basic data structure we have, and they also serve as the
foundation for many other structures. but what does an array look like? what
is it for?

## fundamentals

since it's the simplest data structure we have, its implementation is also
quite simple. at its core, an array is a contiguous block of memory allocated
specifically for that array. as an example, let's create an array of integers
(int) with 6 positions. illustrated, it would look something like this:

::array-diagram{:values='[null, null, null, null, null, null]' start="0x7f2840"}
::

so what's the logic behind it? the fact that an array is contiguous in memory
is what lets us access a position directly by its index, which is a big
advantage. on the other hand, an array has a fixed size: it has to be declared
up front and, even if you don't use every position, the memory is reserved
all the same. we won't get into dynamically allocated arrays for now.

## assigning or reading the value of a position

as i mentioned, because it's allocated contiguously in memory, an array lets
us access its positions directly, with `O(1)` complexity. but how exactly does
that work?

let's take the 6-position array from before and show an insertion and a read:

```cpp [main.cpp]
#include <iostream>

int main() {
    int array[6]; // declaration

    array[3] = 8; // insertion

    std::cout << array[3] << std::endl; // read

    return 0;
}
```

our model would now look like this:

::array-diagram{:values='[null, null, null, 8, null, null]' start="0x7f2840"}
::

and, as a result, the value printed would be the `8` we just inserted.

but how does the program know where position 3 is? how does it go straight to
the point? it looks like magic, but it's just math. first, a few basics:

- we're dealing with an array of integers
- an integer takes 4 bytes (which is why the difference between the addresses
  in the diagram is always 4)

when we declare an array, we have its starting position in memory, `0x7f2840`,
which corresponds to index 0, and the number of positions it will have. from
that, we can compute the offset for any operation:

```
offset                 = 3 × 4 = 12 (0xc)
start address          = 0x7f2840 (8333376)
start address + offset = 0x7f284c (8333388)
```

adding the offset to the starting position gives us the exact address we need
to access:

::array-diagram{:values='[null, null, null, 8, null, null]' start="0x7f2840" :highlight="3"}
::

that's why accessing a position by its index costs `O(1)`.

## conclusion

those are basically the key points of an array. they show up in all sorts of
everyday programming scenarios and serve as the foundation for some of the
data structures we'll cover soon.
