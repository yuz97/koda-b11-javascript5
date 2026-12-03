# Nilai Max

```mermaid
flowchart TD
START@{shape : circle , label :"start"}
DATA["angka = [10, 70, 30, 40, 80, 67, 78, 90]"]
INIT["angkaMax = angka[0]"]
INIT2["i = 0"]
COND{"i < angka.length"}
COND2{"angka[i] > angkaMax"}
RES["angkaMax = angka[i]"]
INC["i++"]
HASIL[/"Output angkaMax"/]
END@{shape : dbl-circ , label :"end"}

START --> DATA
DATA --> INIT
INIT --> INIT2
INIT2 --> COND
COND -- TRUE --> COND2
COND -- FALSE --> HASIL
COND2 -- TRUE --> RES
COND2 -- FALSE --> INC
RES --> INC
INC --> COND
HASIL --> END
```

# Nilai Min

```mermaid
flowchart TD
START@{shape : circle , label :"start"}
DATA["angka2 = [10, 70, 30, 40, 80, 67, 78, 90]"]
INIT["angkaMin = angka2[0]"]
INIT2["i = 0"]
COND{"i < angka2.length"}
COND2{"angka2[i] < angkaMin"}
RES["angkaMin = angka2[i]"]
INC["i++"]
HASIL[/"Output angkaMin"/]
END@{shape : dbl-circ , label :"end"}

START --> DATA
DATA --> INIT
INIT --> INIT2
INIT2 --> COND
COND -- TRUE --> COND2
COND -- FALSE --> HASIL
COND2 -- TRUE --> RES
COND2 -- FALSE --> INC
RES --> INC
INC --> COND
HASIL --> END
```

# Nilai Rata - rata

```mermaid
flowchart TD
START@{shape : circle , label :"start"}
DATA["angka3 = [10, 70, 30, 40, 80, 67, 78, 90]"]
INPUT["total = 0"]
INPUT2["i = 0"]
COND{"i < angka3.length"}
INPUT3["total = total + angka3[i]"]
INCREM["i++"]
RES["res = total / angka3.length"]
OUTPUT[/"Output res"/]
END@{shape : dbl-circ , label :"end"}

START --> DATA
DATA --> INPUT
INPUT --> INPUT2
INPUT2 --> COND
COND -- TRUE --> INPUT3
INPUT3 --> INCREM
INCREM --> COND
COND -- FALSE --> RES
RES --> OUTPUT
OUTPUT --> END
```
