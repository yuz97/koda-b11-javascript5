# Nilai Max

```mermaid
flowchart TD
START@{ shape: circle ,label : "START" }
DATA@{ shape: rect ,label : "angka =  [10, 70, 30, 40, 80, 67, 78, 90]" }
INPUT@{shape : lean-r ,label: "angkaMax = angka[0]"}
INPUT2@{shape : lean-r ,label : "let i = 0"}
COND@{shape: diam ,label : "angka.length"}
INCREM@{shape : rect ,label : "i++"}
COND2@{shape: diam ,label : "angka[i] > angkaMax"}
RES@{shape :r ect ,label : "angkaMax = angka[i]"}
HASIL@{shape : lean-r ,label : "angkaMax"}
END@{ shape: dbl-circ ,label : "END"}

START-->DATA
DATA-->INPUT
INPUT-->INPUT2
INPUT2-->COND
COND--TRUE-->COND2
COND--FALSE-->INCREM
COND-->END
INCREM-->COND
COND2--TRUE-->RES
RES-->HASIL
HASIL-->END
```

# Nilai Min

```mermaid
flowchart TD
START@{ shape: circle ,label : "START" }
DATA@{ shape: rect ,label : "angka2 =  [10, 70, 30, 40, 80, 67, 78, 90]" }
INPUT@{shape : lean-r ,label: "angkaMin = angka2[0]"}
INPUT2@{shape : lean-r ,label : "let i = 0"}
COND@{shape: diam ,label : "angka2.length"}
INCREM@{shape : rect ,label : "i++"}
COND2@{shape: diam ,label : "angka2[i] < angkaMin"}
RES@{shape :r ect ,label : "angkaMin = angka2[i]"}
HASIL@{shape : lean-r ,label : "angkaMin"}
END@{ shape: dbl-circ ,label : "END"}

START-->DATA
DATA-->INPUT
INPUT-->INPUT2
INPUT2-->COND
COND--TRUE-->COND2
COND--FALSE-->INCREM
COND-->END
INCREM-->COND
COND2--TRUE-->RES
RES-->HASIL
HASIL-->END
```

# Nilai Rata - rata

```mermaid
flowchart TD
START@{ shape: circle ,label : "START" }
DATA@{ shape: rect ,label : "angka3 =  [10, 70, 30, 40, 80, 67, 78, 90]" }
INPUT@{shape : lean-r ,label: "total = 0 "}
INPUT2@{shape : lean-r ,label : "let i = 0"}
COND@{shape: diam ,label : "I < angka3.length"}
INPUT3@{shape : rect ,label : "total =total + angka3[i]"}
INCREM@{shape : rect ,label : "i++"}
RES@{shape : lean-r ,label: "res = total / angka3.length"}
END@{ shape: dbl-circ ,label : "END"}

START-->DATA
DATA-->INPUT
INPUT-->INPUT2
INPUT2-->COND
COND--TRUE-->INPUT3
INPUT3-->RES
COND--FALSE-->INCREM
COND-->END
RES--->END
```
