---
category:
- mathematics
- algebra
cover: image.png
date: 2024-06-04 18:47:13
katex: ture
tags:
- algebra
- mathematics
title: 高等代数（上）丘维声 笔记
---

# 高等代数（上）
## 1 线性方程组的解法

### 1.1 解线性方程组的矩阵消元法

1、线性方程组：左端为未知量x的一次齐次式，右端是常数。关键词：系数、常数项、n元线性方程组、解集  

2、线性方程组的初等变换：1）把一个方程的倍数加到另一个方程上；2）互换两个方程位置；3）用一个非零数乘其中一个方程  

3、关键词：阶梯型方程组、简化阶梯型方程组、增广矩阵、系数矩阵、零矩阵、方阵、m级矩阵（方阵）、矩阵的初等变换  

4、阶梯型矩阵：1）零行在下方（如果有零行的话）；2）非零行从左边起第一个不为0的元素（称为主元），它们的列指标随行指标的递增而严格增大。  

5、简化行阶梯形矩阵：1）是阶梯型矩阵；2）非零行的主元为1；3）主元所在列的其余元素为0。  

6、定理1：任意一个矩阵都可以经过一系类初等行变换化成阶梯形矩阵。   
证明：  

7、推论1：任意一个矩阵都可以经过一系类初等行变换化成简化阶梯形矩 

8、线性方程组的一般解：以主元为系数的未知量称为主变量，其余未知量为自由未知量，一般解就是用含自由未知量的式子表示主变量。  

### 1.2线性方程组的解的情况及其判别准则

1、定理1：系数为有理数（或实数、复数）的你元线性方程组的解的情况只有三种可能：1）无解、2）有唯一解、3）有无穷多个解。  

<strong>高斯-约当</strong>算法：  

```mermaid
graph TD
01["线性方程组的增广矩阵"]-->| 初等行变换|02["阶梯形矩阵"]
02-->03{"是否出现“0=d?”"}
03-->|是|04["原方程无解"]
03-->|否 初等行变换|05["简化行阶梯形矩阵"]
05-->06{"非零行数目=未知量数目？"}
06-->|是|07["原方程有唯一解"]
06-->|否 初等行变换|08["有无穷多个解"]
```

如果一个线性方程组有解，那么称它是相容的；否则，称它是不相容的。关键词：齐次线性方程组、零解、非零解  

2、推论1：n元齐次线性方程组有非零解的充分必要是：它的系数矩阵经过初等行变换化成的阶梯形矩阵中，非零行的数目r<n。  

3、推论2：n元齐次线性方程组如果方程的数目s小于未知量的数目n，那么它一定有非零解。

### 1.3 数域

1、定义：复数集的一个子集K如果满足：  
（1） 0，1∈K；  
（2） a，b∈K→a±b，ab∈K，  
a，b∈K，且b≠0→a/b∈K    
那么，称K是一个数域。

2、有理数集Q，实数集R，复数集C都是数域；但整数集Z不是数域，因为Z对于除法不封闭。任何数域都含有有理数域，有理数域是最小的数域，复数域是最大的数域。

3、命题1：任一数域都包含有理数域。

## 2 行列式

### 2.1 n元排列

1、n个不同的自然数的一个全排列称为一个n元排列。  

2、顺序、逆序、逆序数：τ(abcd...)（读音：tao）、奇排列、偶排列、对换(a,b)

3、定理1：对换改变n元排列的奇偶性。

4、定理2：任一n元排列与顺序排列123……n可以经过一系类对换互变，且所做对换次数与这个n元排列有相同的奇偶性。

### 2.2 n阶行列式的定义

1、定义1：n阶行列式是n！项的代数和，其中每一项都是位于不同行、不同列的n个元素的乘积，把这n个元素以行指标为自然序号排好位置，当列指标构成的排列是偶排列时，该项带正号；是奇排列时，该项带负号。即：  
$$
\tag{1}
\begin{vmatrix}
   a_{11} & a_{12} & ... & a_{1n} \\
   a_{21} & a_{22} & ... & a_{2n} \\
   \vdots & \vdots & & \vdots \\
   a_{n1} & a_{n2} & ... & a_{nn}
\end{vmatrix}=
\sum_{j_1j_2...j_n}(-1)^{\tau(j_1j_2...j_n)} a_{1j_1}a_{2j_2}...a_{3j_3}
$$
其中，$j_1j_2...j_n$是n元排列， $\sum$表示对所有的n元排列求和。(1)式称为n阶行列式的<strong>完全展开式</strong>。

令
$$
A=\tag{2}
\begin{bmatrix}
   a_{11} & a_{12} & ... & a_{1n} \\
   a_{21} & a_{22} & ... & a_{2n} \\
   \vdots & \vdots & & \vdots \\
   a_{n1} & a_{n2} & ... & a_{nn}
\end{bmatrix}
$$
则n阶行列式(1)也称为n级矩阵A的行列式，简记作|A|或者det A。

2、命题1：n阶上三角行列式的值等于它的主对角线上n个元素的乘积。

### 2.3 行列式的性质

1、性质1：行列互换，行列式的值不变。推论：行列式的行与列的<strong>地位是对称的</strong>。因此，行列式有关行的性质，对于列也同样成立。

2、性质2：行列式一行的公因子可以提出去。推论：如果行列式中有一行的元素全为0，那么行列式的值为0。
$$
\tag{1}
\begin{vmatrix}
   a_{11} & a_{12} & ... & a_{1n} \\
   \vdots & \vdots & &\vdots \\
   ka_{i1} & ka_{i2} & ... & ka_{in} \\
   \vdots & \vdots & & \vdots \\
   a_{n1} & a_{n2} & ... & a_{nn}
\end{vmatrix}=
k\begin{vmatrix}
   a_{11} & a_{12} & ... & a_{1n} \\
   \vdots & \vdots & &\vdots \\
   a_{i1} & a_{i2} & ... & a_{in} \\
   \vdots & \vdots & & \vdots \\
   a_{n1} & a_{n2} & ... & a_{nn}
\end{vmatrix}
$$


3、性质3：行列式中若是有某一行是两组数的和，则此行列式等于两个行列式的和，这两个行列式的这一行分别是第一组数和第二组数，而其余各行与原来行列式的相应各行相同。即：
$$
\begin{vmatrix}
   a_{11} & a_{12} & ... & a_{1n} \\
   \vdots & \vdots & &\vdots \\
   b_1+c_1 & b_2+c_2& ... & b_n+c_n \\
   \vdots & \vdots & & \vdots \\
   a_{n1} & a_{n2} & ... & a_{nn}
\end{vmatrix}(第i行)=
\begin{vmatrix}
   a_{11} & a_{12} & ... & a_{1n} \\
   \vdots & \vdots & &\vdots \\
   b_1 & b_2 & ... & b_n \\
   \vdots & \vdots & & \vdots \\
   a_{n1} & a_{n2} & ... & a_{nn}
\end{vmatrix}+
\begin{vmatrix}
   a_{11} & a_{12} & ... & a_{1n} \\
   \vdots & \vdots & &\vdots \\
   c_1 & c_2 & ... & c_n \\
   \vdots & \vdots & & \vdots \\
   a_{n1} & a_{n2} & ... & a_{nn}
\end{vmatrix} \tag{2}
$$
4、性质4：两行互换，行列式反号。

5、性质5：两行相同，行列式的值为0。

6、性质6：两行成比例，行列式的值为0。

7、性质7：把一行的倍数加到另一行上，行列式的值不变。

```mermaid
graph TD
 00[行列式定义]--> 01["性质1：行列互换<br />，行列式的值不变"]
 00 --> 03["性质3：行列式中若是有某一行是两<br />组数的和，则此行列式等于两个行列<br />式的和，这两个行列式的这一行分别<br />是第一组数和第二组数，而其余各行<br />与原来行列式的相应各行相同。"]
 00 --> 02["性质2：行列式一行的<br />公因子可以提出去。"]
 00 --> 04["性质4：两行互换<br />，行列式反号。"]
 04 --> 05["性质5：两行相同<br />，行列式的值为0。"]
 02 --> 06["性质6：两行成比<br />例，行列式的值为0。"] 
 05 --> 06
 03 --> 07["性质7：把一行的倍数加到另一行上，行列式的值不变。"]
 06 --> 07
```

8、综上，如果$A \xrightarrow{初等行变换}B$，那么$|B|=l|A|$，其中$l$是个非零数。

### 2.4 行列式按一行（列）展开

1、定义1：n阶行列式$|A|$中，划去第$i$行和，第$j$列，剩下的元素按原来次序组成的$n-1$阶行列式称为矩阵A的$(i,j)$元的<strong>余子式</strong>，记作$M_{ij}$。令
$$
\tag{1}A_{ij}=(-1)^{i+j}M_{ij}
$$
称$A_{ij}$是A的$(i,j)$元的<strong>代数余子式</strong>。

2、定理1：n阶行列式$|A|$等于它的第$i$行元素与自己的代数余子式的乘积之和，即
$$
\tag{2}|A|=a_{i1}A_{i1}+a_{i2}A_{i2}+\dots+a_{im}A_{im}=\sum_{j=1}^na_{ij}A_{ij}
$$
其中$i\in\{1,2\dots n\}$，(2)式称为n阶行列式按第$i$行的展开式。

3、定理2：n阶行列式$|A|$等于它的第$j$列元素与自己的代数余子式的乘积之和，即
$$
|A|=a_{1j}A_{1j}+a_{2j}A_{2j}+\dots+a_{nj}A_{nj}=\sum_{l=1}^na_{lj}A_{lj} \tag{3}
$$
4、定理3：n阶行列式$|A|$的第$i$行元素与第$k$行$(k\neq i)$的相应元素的代数余子式的乘积之和等于0，即
$$
a_{i1}A_{k1}+a_{i2}A_{k2}+\dots +a_{in}A_{kn}=0,当\space k \neq i \tag{4}
$$


5、定理4：n阶行列式$|A|$的第$j$列元素与第$l$列$(l\neq j)$的相应元素的代数余子式的乘积之和等于0，即
$$
a_{1j}A_{1l}+a_{2j}A_{2l}+\dots +a_{nj}A_{nl}=0,当\space l \neq j \tag{5}
$$
6、小结
$$
\sum_{j=1}^na_{ij}A_{kj}=\begin{cases}
   |A|, & 当k=i， \\
   0, & 当k \neq i;
\end{cases}\tag{6}
$$

$$
\sum_{i=1}^na_{ij}A_{il}=\begin{cases}
   |A|, & 当l=j， \\
   0, & 当l \neq j.
\end{cases}\tag{7}
$$

7、<strong>范德蒙(Vandermonde)行列式</strong>
$$
\begin{vmatrix}
	1 & 1 & 1 & \dots & 1 \\
   a_1 & a_2 & a_3 & ... & a_n \\
   a_1^2 & a_2^2 & a_3^2 & ... & a_n^2 \\
   \vdots & \vdots & \vdots & & \vdots \\
   a_1^{n-2} & a_2^{n-2} & a_3^{n-2} & ... & a_n^{n-2} \\
   a_1^{n-1} & a_2^{n-1} & a_3^{n-1} & ... & a_n^{n-1} \\
\end{vmatrix}=
\prod_{1\leqslant j < i\leqslant n}(a_i-a_j) \tag{8}
$$

### 2.5 克莱姆(Cramer)法则

1、定理1：数域K上n个方程的n元线性方程组有唯一解的充分必要条件是它的系数行列式（即系数矩阵A的行列式$|A|$）不等于0。

推论1：数域K上n个方程的n元齐次线性方程组只有零解的充分必要条件是它的系数行列式不等于0。从而它有非零解的充分必要条件是它的系数行列式等于0。

2、定理2：n个方程的n元线性方程组(1)的系数行列式$|A|\neq 0$时，它的唯一解是
$$
(\frac {|B_1|} {|A|},\frac {|B_2|} {|A|},\dots,\frac {|B_n|} {|A|}). \tag{1}
$$

### 2.6 行列式按k行（列）展开

1、定义1：n阶行列式$|A|$中任意取定$k$行，$k$列$1 \leqslant k < n$，位于这些行和列的交叉处的$k^2$个元素按原来的排法组成的$k$阶行列式，称为$|A|$的一个<strong>k阶子式</strong>。

取定$|A|$的第$i_1,i_2,\dots,i_k$行$(i_1<i_2<\dots<i_k)$，第$j_1,j_2,\dots,j_k$列$(j_1<j_2<\dots<j_k)$，所得到的k阶子式记作
$$
A\begin{pmatrix}
  i_1,i_2,\dots,i_k \\
  j_1,j_2,\dots,j_k
\end{pmatrix} \tag{1}
$$
划去这个k阶子式所在的行和列，剩下的元素按原来的排法组成的$(n-k)$阶行列式，称为子式(1)的**余子式**，它前面乘以
$$
(-1)^{(i_1+i_2+\dots+i_k)+(j_1+j_2+\dots+j-k)},
$$
则称为子式(1)的**代数余子式**。令
$$
\begin{align}
\{i_1^`,i_2^`,\dots,i_{n-k}^`\}&=\{1,2,\dots,n\}\backslash\{i_1,i_2,\dots,i_k\},\\
\{j_1^`,j_2^`,\dots,j_{n-k}^`\}&=\{1,2,\dots,n\}\backslash\{j_1,j_2,\dots,j_k\},
\end{align}
$$
并且$i_1^`<i_2^`<\dots<i_{n-k}^`,j_1^`<j_2^`<\dots<j_{n-k}^`$，则子式(1)的余子式为
$$
A\begin{pmatrix}
  i_1^`,i_2^`,\dots,i_{n-k}^` \\
  j_1^`,j_2^`,\dots,j_{n-k}^`
\end{pmatrix} \tag{2}
$$
2、定理1：**拉普拉斯(Laplace)定理**（或行列式按k行展开定理），在n阶行列式$|A|$中，取定第$i_1,i_2,\dots,i_k$行$(i_1<i_2<\dots<i_k)$，则这k行元素形成的所有k阶子式与它们自己的代数余子式的乘积之和等于$|A|$，即
$$
|A|=\sum_{1\leqslant j_1<j_2<\dots<j_k}
A\begin{pmatrix}
  i_1,i_2,\dots,i_k \\
  j_1,j_2,\dots,j_k
\end{pmatrix}
(-1)^{(i_1+i_2+\dots+i_k)+(j_1+j_2+\dots+j-k)}
A\begin{pmatrix}
  i_1^`,i_2^`,\dots,i_{n-k}^` \\
  j_1^`,j_2^`,\dots,j_{n-k}^`
\end{pmatrix}. \tag{3}
$$
推论1：
$$
\begin{vmatrix}
	A & 0 \\
	C & B
\end{vmatrix}=|A|*|B|. \tag{4}
$$

## 3 线性方程组的解集的结构

### 3.1 n维向量空间$K^n$

1、定义1：数域K上所有n元有序数组组成的集合$K^{n}$,连同定义在它上面的加法运算和数量乘法运算，以及满足的8条运算法则一起，称为数域K上的一个**n维向量空间**。$K^{n}$的元素称为**n维向量**；设向量$\alpha =(a_1,a_2,\dots,a_n)$，称$a_i$是$\alpha$的第$i$个**分量**。

取定一个数域K，设n是任意给定的一个正整数。令
$$
K^n=\{(a_1,a_2,\dots,a_n)\space|\space a_i \in K,i=1,2,\dots,n\}.
$$
如果$a_1=b_1,a_2=b_2,\dots,a_n=b_n$，则称$K^ n$中两个元素$(a_1,a_2,\dots,a_n)$与$(b_1,b_2,\dots,b_n)$相等。

在$K^{n}$中规定加法运算如下：
$$
(a_1,a_2,\dots,a_n)+(b_1,b_2,\dots,b_n)\xlongequal{\text{def}}(a_1+b_1,a_2+b_2,\dots,a_n+b_n)
$$
在$K$的元素与$K^{n}$的元素之间规定数量乘法运算如下：
$$
k(a_1,a_2,\dots,a_n) \xlongequal{\text{def}} (ka_1,ka_2,\dots,ka_n)
$$
容易直接验证加法和数量乘法满足下述8条运算法则：对于$\alpha ,\beta ,\gamma \in K^n ;\space k,l \in K$  有

(1)$\alpha + \beta = \beta + \alpha$；

(2)$(\alpha +\beta)+\gamma=\alpha +(\beta +\gamma)$；

(3)把元素$(0,0,\dots,0)$记作**0**，它使得
$$
\bold 0+\alpha=\alpha+\bold 0=\alpha,
$$
称**0**是$K^n$的**零元素**；

(4)对于$\alpha=(a_1,a_2,\dots,a_n)\in K^n$，令
$$
-\alpha \xlongequal{\text{def}} (-a_1,-a_2,\dots,-a_n) \in K^n,
$$
有
$$
\alpha+(-\alpha)=(-\alpha)+\alpha=\bold 0,
$$
称$-\alpha$是$\alpha$的**负元素**；

(5)$1\alpha=\alpha$;

(6)$(kl)\alpha=k(l\alpha)$;

(7)$(k+l)\alpha=k\alpha+l\alpha$;

(8)$k(\alpha+\beta)=k\alpha+k\beta$.

2、补充：

(1)通常用小写字母$\alpha ,\beta ,\gamma$表示向量。

(2)在n维向量空间$K^n$中，可以定义减法运算如下：
$$
\alpha -\beta \xlongequal{\text{def}} \alpha +(-\beta).
$$
(3)在n维向量空间$K^n$中，容易直接验证下述4条性质：
$$
\begin{aligned}
0\alpha=\bold 0,&  \qquad \forall \alpha \in K^n; \\
(-1)\alpha=-\alpha,&  \qquad \forall \alpha \in K^n; \\
k\bold 0=\bold 0,&  \qquad \forall k \in K; \\
k\alpha=\bold 0 \implies & k=0 \, 或 \, \alpha=\bold 0
\end{aligned}
$$
(4)n元有序数组写成一行，称为**行向量**；写成一列，称为**列向量**。$K^n$既是n维行向量组成的向量空间，也是n维列向量组成的向量空间。

(5)在$K^n$中，给定向量组$\alpha_1,\alpha_2,\dots,\alpha_s$，对于$\beta \in K^n$，如果存在K中一组数$c_1,c_2,\dots,c_s$使得
$$
\beta=c_1\alpha_1+c_2\alpha_2+\dots+c_s\alpha_s,
$$
那么称$\beta$可以由$\alpha_1,\alpha_2,\dots,\alpha_s$**线性表出（示）**。$\beta$是向量组$\alpha_1,\alpha_2,\dots,\alpha_s$的一个**线性组合**，其中$c_1,c_2,\dots,c_s$称为**系数**。

3、定义2：$K^n$的一个非空子集U如果满足：
$$
\begin{aligned}
(1) \quad & \alpha,\gamma \in U \implies \alpha +\gamma \in U, \\
(2) \quad & \alpha \in U,k\in K \implies k\alpha \in U,
\end{aligned}
$$
那么称U是$K^n$的一个**线性子空间**，简称**子空间**。其中性质（1）称为U对于$K^n$的**加法封闭**；性质（2）称为U对于$K^n$的**数量乘法封闭**。

(1) {**0**}是$K^n$的一个子空间，称为**零子空间**。$K^n$本身也是$K^n$的一个子空间。

(2) 从而，$K^n$中，向量组$\alpha_1,\alpha_2,\dots,\alpha_s$的所有线性组合组成的集合W是$K^n$的一个子空间，称它为$\alpha_1,\alpha_2,\dots,\alpha_s$**生成（或张成）的子空间**，记作
$$
<\alpha_1,\alpha_2,\dots,\alpha_s>
$$
(3) 命题1：数域K上n元线性方程组$x_1\alpha_1+x_2\alpha_2+\dots+x_n\alpha_n=\beta$有解
$$
\begin{aligned}
\iff & \beta \, 可以由\, \alpha_1,\alpha_2,\dots,\alpha_n \,线性表出 \\
\iff & \beta \in <\alpha_1,\alpha_2,\dots,\alpha_n>
\end{aligned}
$$

### 3.2 线性相关与线性无关的向量组

1、定义1：$K^n$中向量组$\alpha_1,\alpha_2,\dots,\alpha_s(s\geqslant 1)$称为是**线性相关**的，如果有K中不全为0的数$k_1,k_2,\dots,k_s$，使得
$$
k_1\alpha_1+\dots+k_s\alpha_s=\bold 0
$$
2、定义2：$K^n$中向量组$\alpha_1,\alpha_2,\dots,\alpha_s(s\geqslant 1)$如果不是线性相关的，那么称为**线性无关**的。

3、从定义1和定义2显得：

（1）包含零向量的向量组一定线性相关$(k\bold 0+\alpha_2+\dots+0\alpha_s=\bold 0)$;

（2）单个向量$\alpha$线性相关当且仅当$\alpha=\bold 0(因为k\alpha=0,k\not=0 \iff\alpha=\bold 0)$;

从而单个向量$\alpha$线性无关当且仅当$\alpha \not= \bold 0$;

（3）$K^n$中，向量组
$$
\varepsilon_1=\begin{bmatrix} 1 \\0\\0\\ \vdots \\0\\0\end{bmatrix},
\varepsilon_2=\begin{bmatrix} 0 \\1\\0\\ \vdots \\0\\0\end{bmatrix},\dots,
\varepsilon_n=\begin{bmatrix} 0 \\0\\0\\ \vdots \\0\\1\end{bmatrix},
$$
是线性无关的。

4、向量组线性相关与线性无关区别：

（1）从线性组合看：
$$
\begin{aligned}
&向量组\alpha_1,\dots,\alpha_s(s\geqslant1)线性相关 \\
\iff&它们有系数不全为0的线性组合等于零向量；\\ \\
&向量组\alpha_1,\dots,\alpha_s(s\geqslant 1)线性无关 \\
\iff&它们只有系数全为0的线性组合才会等于零向量。
\end{aligned}
$$
（2）从线性表出看：
$$
\begin{aligned}
&向量组\alpha_1,\dots,\alpha_s(s\geqslant 2)线性相关 \\
\iff&其中至少有一个向量可以由其余向量线性表出；\\ \\
&向量组\alpha_1,\dots,\alpha_s(s\geqslant 2)线性无关 \\
\iff&其中每一个向量都不能由其余向量线性表出。
\end{aligned}
$$


（3）从齐次线性方程组看：
$$
\begin{aligned}
&列向量组\alpha_1,\dots,\alpha_s(s\geqslant 1)线性相关 \\
\iff&齐次线性方程组x_1\alpha_1+\dots+x_s\alpha_s=\bold 0有非零解；\\ \\
&列向量组\alpha_1,\dots,\alpha_s(s\geqslant 1)线性无关 \\
\iff&齐次线性方程组x_1\alpha_1+\dots+x_s\alpha_s=\bold 0只有零解。
\end{aligned}
$$


（4）从行列式看：
$$
\begin{aligned}
&n个n维列（行）向量\alpha_1,\dots,\alpha_n(s\geqslant 1)线性相关 \\
\iff&以\alpha_1,\dots,\alpha_n为列（行）向量组的矩阵的行列式等于零；\\ \\
&n个n维列（行）向量\alpha_1,\dots,\alpha_n(s\geqslant 1)线性无关 \\
\iff&以\alpha_1,\dots,\alpha_n为列（行）向量组的矩阵的行列式不等于零。
\end{aligned}
$$


（5）从向量组线性表出一个向量的方式看：
$$
\begin{aligned}
设向量\beta 可以由向量组\alpha_1,\dots,\alpha_s线性表出，则 \\
向量组\alpha_1,\dots,\alpha_s线性无关
\iff&表出方式唯一；\\ 
向量组\alpha_1,\dots,\alpha_s线性相关 
\iff&表出方式有无穷多种。
\end{aligned}
$$


（6）从向量组与它的部分组的关系看：
$$
\begin{aligned}
&如果向量组的一个部分组线性相关，那么整个向量组也线性相关。 \\
&如果向量组线性无关，那么它的任何一个部分组也线性无关。
\end{aligned}
$$


（7）从向量组与它的延伸组或缩短组的关系看：
$$
\begin{aligned}
&如果向量组线性无关，那么把每个向量添上m个分量（所添分量位置对于每个向量都一样）得到的延伸组也线性无关。 \\
&如果向量组线性相关，那么把每个向量去掉m个分量（去掉的分量位置对于每个向量都一样）得到的缩短组也线性相关。
\end{aligned}
$$
5、命题1：设向量组$\alpha_1,\dots,\alpha_s$线性无关，则向量$\beta$可以由$\alpha_1,\dots,\alpha_s$线性表出的充分必要条件是$\alpha_1,\dots,\alpha_s,\beta$线性相关。

推论1：设向量组$\alpha_1,\dots,\alpha_s$线性无关，则向量$\beta$不能由$\alpha_1,\dots,\alpha_s$线性表出的充分必要条件是$\alpha_1,\dots,\alpha_s,\beta$线性无关。

6、替换定理：设向量组$\alpha_1,\dots,\alpha_s$线性无关，$\beta=b_1\alpha_1,\dots,b_s\alpha_s$。如果$b_i\not=0$，那么用$\beta$替换$\alpha_i$后得到的向量组$\alpha_1,\dots,\alpha_{i-1},\beta,\alpha_{i+1},\dots,\alpha_s$也线性无关。

### 3.3 向量组的秩

1、定义1：向量组的一个部分组称为一个**极大线性无关组**，如果这个部分组本身是线性无关的，但是从这个向量组的其余向量（如果还有的话）中任取一个添进去，得到的新的部分组都线性相关。

2、定义2：如果向量组$\alpha_1,\dots,\alpha_s$的每一个向量都可以由向量组$\beta_1,\dots,\beta_r$线性表出，那么称向量组$\alpha_1,\dots,\alpha_s$可以由向量组$\beta_1,\dots,\beta_r$线性表出。如果向量组$\alpha_1,\dots,\alpha_s$与向量组$\beta_1,\dots,\beta_r$可以相互线性表出，那么称向量组$\alpha_1,\dots,\alpha_s$与向量组$\beta_1,\dots,\beta_r$**等价**，记作
$$
\{\alpha_1,\dots,\alpha_s\}\cong\{\beta_1,\dots,\beta_r\}
$$
向量组的等价是向量组之间的一种关系。可以证明其具有以下三种性质：
$$
\begin{aligned}
&(1)反身性。即任何一个向量组都与自身等价； \\
&(2)对称性。即如果\alpha_1,\dots,\alpha_s与\beta_1,\dots,\beta_r 等价，那么\beta_1,\dots,\beta_r与\alpha_1,\dots,\alpha_s等价； \\
&(3)传递性。即如果 \\
&\qquad \{\alpha_1,\dots,\alpha_s\}\cong\{\beta_1,\dots,\beta_r\},\{\beta_1,\dots,\beta_r\}\cong\{\gamma_1,\dots,\gamma_t\}， \\
&那么\qquad \qquad \qquad \{\alpha_1,\dots,\alpha_s\}\cong\{\gamma_1,\dots,\gamma_t\}。
\end{aligned}
$$
3、命题1：向量组与它的极大线性无关组等价。

推论1：向量组的任意两个极大线性无关组等价。

推论2：$\beta$可以由向量组$\alpha_1,\dots,\alpha_s$线性表出当且仅当$\beta$可以由$\alpha_1,\dots,\alpha_s$的一个极大线性无关组线性表出。

4、引理1：设向量组$\beta_1,\dots,\beta_r$可以由向量组$\alpha_1,\dots,\alpha_s$线性表出，如果$r>s$，那么$\beta_1,\dots,\beta_r$线性相关。

推论3：设向量组$\beta_1,\dots,\beta_r$可以由向量组$\alpha_1,\dots,\alpha_s$线性表出，如果$\beta_1,\dots,\beta_r$线性无关，那么$r\leqslant s$。

推论4：等价的线性无关的向量组所含向量的个数相等。

推论5：向量组的任意两个极大线性无关组所含向量的个数相等。

5、定义3：向量组的极大线性无关组所含向量的个数称为这个**向量组的秩**。

全由零向量组成的向量组的秩规定为0。

向量组$\alpha_1,\dots,\alpha_s$的秩记作$rank\{\alpha_1,\dots,\alpha_s\}$。

6、命题2：向量组$\alpha_1,\dots,\alpha_s$线性无关的充分必要条件是它的秩等于它所含向量的个数。

7、命题3：如果向量组（1）可以由向量组（2）线性表出，那么：（1）的秩$\leqslant$（2）的秩

8、命题4：等价的向量组有相等的秩。（注意：秩相等的向量组不一定等价）

### 3.4 子空间的基与维数

1、定义1：设U是$K^n$的一个子空间，如果$\alpha_1,\dots,\alpha_r \in U$,并且满足下述两个条件：
$$
\begin{aligned}
&(1)\alpha_1,\dots,\alpha_r线性无关，\\
&(2)U中每一个向量都可以由\alpha_1,\dots,\alpha_r线性表出，
\end{aligned}
$$
那么称$\alpha_1,\dots,\alpha_r$是U的一个**基**。

显然，$\varepsilon_1,\dots,\varepsilon_n$是$K^n$的一个基，称它为$K^n$的**标准基**。

2、定理1：$K^n$的任一非零子空间U都有一个基。

3、定理2：$K^n$的非零子空间U的任意两个基所含的向量的个数相等。

4、定义2：$K^n$的非零子空间U的一个基所含向量的个数称为U的维数，记作$dim_K\, U$，或者$dim \, U$。

零子空间的维数规定为0。

因为$dim \, K^n=n$，所以称$K^n$为n维向量空间。

对于$\alpha=a_1\alpha_1+\dots+a_r\alpha_r$，把有序数组$(a_1,\dots,a_r )$称为$\alpha$在基$\alpha_1,\dots,\alpha_r$下的**坐标**。

5、命题1：设$dim \, U=r$，则U中任意r+1个向量都线性相关。

6、命题2：设$dim \, U=r$，则U中任意r个线性无关的向量都是U的一个基。

7、命题3：设$dim \, U=r$，设$\alpha_1,\dots,\alpha_r \in U$。如果U中每一个向量都可以由$\alpha_1,\dots,\alpha_r $线性表出，那么$\alpha_1,\dots,\alpha_r $是U的一个基。

8、命题4：设U和W都是$K^n$的非零子空间，如果$U\subseteq W$，那么$dim \, U \leqslant dim \, W$。

9、命题5：设U和W是$K^n$的两个非零子空间，且$U\subseteq W$，如果$dim \, U = dim \, W$，那么$U= W$。

10、定理3：向量组$\alpha_1,\dots,\alpha_s$的一个极大线性无关组是这个向量组生成的子空间$<\alpha_1,\dots,\alpha_s>$的一个基，从而
$$
dim<\alpha_1,\dots,\alpha_s>=rank\{\alpha_1,\dots,\alpha_s\}.
$$

### 3.5 矩阵的秩

1、定理1：阶梯型矩阵J的行秩与列秩相等，它们都等于J的非零行的个数；并且J的主元所在的列构成列向量的一个极大线性无关组。

2、定理2：矩阵的初等行变换不改变矩阵的行秩。

3、定理3：矩阵的初等行变换不改变矩阵的列向量组的线性相关性，从而不改变矩阵的列秩。

4、定理4：任一矩阵A的行秩等于它的列秩。

5、定义1：矩阵A的行秩与列秩统称为A的**秩**，记作$rank (A)$。

6、推论1：设矩阵A经过初等行变换化成阶梯型矩阵J，则A的秩等于J的非零行个数。设J的主元所在的列是第$j_1,j_2,\dots,j_r$列，则A的第$j_1,j_2,\dots,j_r$列构成A的列向量组的一个极大线性无关组。

7、推论2：矩阵的初等列变换不改变矩阵的秩。

8、定理5：任一非零矩阵的秩等于它的不为零的子式的最高阶数。

9、推论3：设$s\times n$矩阵A的秩为r，则A的不等于零的r阶子式所在的列（行）构成A的列（行）向量组的一个极大线性无关组。

10、推论4：n级矩阵A满秩的充分必要条件是$|A|\not=0$。

### 3.6 线性方程组有解的充分必要条件

1、定理1（线性方程组有解判别定理）：数域K上线性方程组
$$
x_1\alpha_1+\dots+x_n\alpha_n=\beta \tag{1}
$$
有解的充分必要条件是：它的系数矩阵与增广矩阵的秩相等。

2、定理2：数域K上n元线性方程组（1）有解时，如果它的系数矩阵等于n，那么方程组（1）有唯一解；如果A的秩小于n，那么方程组（1）有无穷多个解。

推论1：齐次线性方程组有非零解的充分必要条件是：它的系数矩阵的秩小于未知量的个数。

### 3.7 齐次线性方程组的解集的结构

数域K上n元齐次线性方程组
$$
x_1\alpha_1+\dots+x_n\alpha_n=\bold 0\tag{1}
$$
的一个解是$K^n$中一个向量，称它为齐次线性方程组（1）的一个**解向量**。齐次线性方程组（1）的解集W是$K^n$的一个非空子集。

性质1：若$\gamma,\delta \in W$，则$\gamma+\delta \in W.$

性质2：$若\gamma \in W,k \in K,则k\gamma \in W.$

由上述得，齐次线性方程组（1）的解集W是$K^n$的一个子空间，称它为方程组（1）的**解空间**。如果方程组（1）的系数矩阵A的秩等于n，那么$W=\{\bold 0 \}$。如果$rank(A)<n$，那么W是非零子空间。从而W有基。把解空间W的一个基称为齐次线性方程组（1）的一个**基础解系**，即：

定义1：齐次线性方程组（1）有非零解时，如果它的有限多个解$\eta_1,\eta_2,\dots,\eta_t$满足：
$$
\begin{aligned}
&(1)\eta_1,\eta_2,\dots,\eta_t 线性无关；\\
&(2)齐次线性方程组（1）的每一个解都可以由\eta_1,\eta_2,\dots,\eta_t 线性表出，
\end{aligned}
$$
那么称$\eta_1,\eta_2,\dots,\eta_t$是齐次线性方程组（1）的一个**基础解系**。其解集W表示为：
$$
W=\{k_1\eta_1+k_2\eta_2+\dots+k_t\eta_t \,|\,k_i \in K,i=1,2,\dots,t\}.
$$
通常也说齐次线性方程组（1）的全部解是：
$$
k_1\eta_1+k_2\eta_2+\dots+k_t\eta_t \, ,\,k_1,k_2,\dots,k_i \in K
$$
定理1：数域K上n元齐次线性方程组的解空间W的维数为
$$
dim \, W=n-rank(A),\tag{2}
$$
其中A是方程组的系数矩阵。从而当齐次线性方程组（1）有非零解时，它的每个基础解系所含解向量的个数都等于$n-rank(A)$。

### 3.8 非齐次线性方程组的解集的结构

对于数域K上n元非齐次线性方程组
$$
x_1\alpha_1+\dots+x_n\alpha_n=\beta \tag{1}
$$
设其解集为U。为此考虑相应的齐次线性方程组
$$
x_1\alpha_1+\dots+x_n\alpha_n=\bold 0\tag{2}
$$
称它为非齐次线性方程组（1）的**导出组**。导出组的解空间用W表示。

性质1：若$\gamma,\delta \in U$，则$\gamma-\delta \in W.$

性质2：$若\gamma \in U,\eta \in W,则\gamma+\eta \in U.$

定理1：如果数域K上n元非齐次线性方程组（1）有解，那么它的解集U为
$$
U=\{\gamma_0+\eta \, | \, \eta \in W\}, \tag{3}
$$
其中$\gamma_0$是非齐次线性方程组（1）的一个解（称$\gamma_0$是**特解**），W是方程组（1）的导出组的解空间。

我们把集合$\{\gamma_0+\eta \, | \, \eta \in W\}$记作$\gamma_0+W$。称它是一个W型的**线性流形**（或子空间W的一个**陪集**），把$dim\,W$称为线性流形$\gamma_0+W$的维数。

注：U不是子空间，因为U对于加法和数乘都不封闭。

推论1：如果n元非齐次线性方程组（1）有解，那么它的解唯一的充分必要条件是：它的导出组（2）只有零解。

## 4 矩阵的运算

### 4.1 矩阵的运算



1、数域K上两个矩阵称为**相等**，如果它们的行数相等，列数也相等，并且它们的所有元素对应相等。

2、定义1：设$A=(a_{ij}),B=(b_{ij})$都是数域K上$s \times n$矩阵，令
$$
C=(a_{ij}+b_{ij})_{s \times n},
$$
则称矩阵C是矩阵A与B的和，记作$C=A+B$。

3、定义2：设$A=(a_{ij})$是数域K上$s \times n$矩阵，$k\in K$，令
$$
M=(ka_{ij})_{s \times n},
$$
则称矩阵M是k与矩阵A的**数量乘积**，记作$M=kA$。

4、设$A=(a_{ij})$，矩阵$(-a_{ij})$称为A的负矩阵，记作—A。容易验证，矩阵的加法与数量乘法运算满足类似于n维向量的加法与数量乘法所满足的8条运算法则。并可由负矩阵概念定义矩阵减法运算。

5、定义3：设$A=(a_{ij})_{s \times n}$，$B=(b_{ij})_{n \times m}$，令
$$
C=(c_{ij})_{s \times m},
$$
其中
$$
c_{ij}=a_{i1}b_{1j}+a_{i2}b_{2j}+\dots+a_{in}b_{nj}=\sum_{k=1}^n a_{ik}b_{kj}\, ,\,
i=1,2,\dots,s;j=1,2,\dots,m.
$$
则称矩阵C为矩阵A与矩阵B的乘积，记作$C=AB$。

注：

（1）只有左矩阵的列数与右矩阵的行数相同的两个矩阵才能相乘；

（2）乘积矩阵的$(i,j)$元等于左矩阵的第$i$行与右矩阵的第$j$列的对应元素的乘积之和；

（3）乘积矩阵的行数等于左矩阵的行数，乘积矩阵的列数等于右矩阵的列数。

6、对于$AB=0$，若$B\not=0$，则称A是一个**左零因子**，若$A\not=0$，则称B是是一个**右零因子**，左零因子和右零因子统称为**零因子**。显然，零矩阵是零因子，称为**平凡的零因子**。

7、矩阵的乘法适合**结合律**和**左右分配律**。另与数量乘法一起满足：$k(AB)=(kA)B=A(kB)$。

8、主对角线上元素都是1，其余元素为0的n级矩阵称为n级**单位矩阵**，记作$I_n$,或简记$I$。$kI$称为**数量矩阵**。

9、若$AB=BA$，则称A与B**可交换**。数量矩阵与任一同级矩阵可交换。

10、由于矩阵的乘法适合结合律，因此可定义n级矩阵A的非负整数次幂：
$$
\begin{aligned}
&A^m\xlongequal{\text{def}}A\cdot A\cdot \ldots\cdot A,\,m\in Z^+;\\
&A^0\xlongequal{\text{def}}I.
\end{aligned}
$$
容易看出，对于任意自然数$k,l$有：
$$
A^kA^l=A^{k+l},\,(A^k)^l=A^{kl}.
$$
注：由于矩阵乘法不满足交换律，故一般来说，$(AB)^k\not=A^kB^k$。

11、对于矩阵转置有：
$$
\begin{aligned}
(1)\qquad&(A+B)'=A'+B';\\
(2)\qquad&(kA)'=kA';\\
(3)\qquad&(AB)'=B'A'.
\end{aligned}
$$

### 4.2 特殊矩阵

1、对角矩阵

定义1：主对角线以外的元素全为0的方阵称为**对角矩阵**，简记作：$diag\{d_1,d_2,\dots,d_n\}$。

命题1：用一个对角矩阵左（右）乘一个矩阵A，就相当于用对角矩阵的主对角元分别去乘A的相应的行（列）。

2、基本矩阵

定义2：只有一个元素是1，其余元素全为0的矩阵称为**基本矩阵**。$(i,j)$元为1的基本矩阵记作$E_{ij}$。故：
$$
A=(a_{ij})_{s \times n}=\begin{bmatrix}
	a_{11} & a_{12} & ... & a_{1n} \\
   a_{21} & a_{22} & ... & a_{2n} \\
   \vdots & \vdots & & \vdots \\
   a_{s1} & a_{s2} & ... & a_{sn}
\end{bmatrix}=a_{11}E_{11}+a_{12}E_{12}+\dots+a_{sn}E_{sn}=\sum_{i=1}^s\sum_{j=1}^n a_{ij}E_{ij}.
$$


命题2：用$E_{ij}$左乘一个矩阵A，就相当于把A的第j行搬到第i行的位置，而乘积矩阵的其余行全为零行；用$E_{ij}$右乘一个矩阵A，就相当于把A的第j列搬到第i列的位置，而乘积矩阵的其余列全为零列。故：
$$
\begin{aligned}
&E_{ij}E_{kl}= \begin{cases}
   E_{il}&当k=j; \\
   0&当k\not=j.
\end{cases} \\
&E_{ij}AE_{kl}=a_{jk}E_{il}.
\end{aligned}
$$
3、上（下）三角矩阵

定义3：主对角线下（上）方元素全为0的方阵称为上（下）三角矩阵。

A为上三角矩阵的充分必要条件：
$$
a_{ij}=0,当i>j.\, A=\sum_{i=1}^n\sum_{j=1}^n a_{ij}E_{ij}.
$$
命题3：两个n级上三角矩阵A与B的乘积仍为上三角矩阵，并且AB的主对角线元素等于A与B的相应主对角元的乘积。两个n级下三角矩阵A与B的乘积仍为下三角矩阵，并且AB的主对角线元素等于A与B的相应主对角元的乘积。

4、初等矩阵

定义4：由单位矩阵经过一次初等行（列）变换得到的矩阵称为**初等矩阵**。容易得出，初等矩阵只有下面三种类型：

$$
\begin{aligned}
&I\xrightarrow{(j)+(i)\cdot k}P(j,i(k)),\\
&I\xrightarrow{(i,j)}P(i,j),\\
&I\xrightarrow{(i)\cdot c}P(i(c)),\, c\not=0;
\end{aligned}
$$
设A是一个$s \times n$矩阵，它的行向量组是$\gamma_1,\gamma_2,\dots,\gamma_s$；列向量组是$\alpha_1,\alpha_2,\dots,\alpha_n$。则
$$
\begin{aligned}
&P(j,i(k))A=\begin{bmatrix}
1   &      &      &      &  &      &  \\
    &\ddots&      &      &  &      &  \\
    &      & 1    &      &  &      &  \\
    &      &\vdots&\ddots&  &      &  \\
    &      &   k  &\dots &1 &      &  \\
    &      &      &      &  &\ddots&  \\
    &      &      &      &  &      & 1
\end{bmatrix}
\begin{bmatrix}
\gamma_1 \\ \gamma_2 \\ \vdots \\ \gamma_s
\end{bmatrix}=
\begin{bmatrix}
\gamma_1 \\ \vdots \\ \gamma_i \\ \vdots \\ k\gamma_i+\gamma_j \\ \vdots \\ \gamma_s
\end{bmatrix} ,\\
&AP(j,i(k))=(\alpha_1,\alpha_2,\dots,\alpha_n)\begin{bmatrix}
1   &      &      &      &  &      &  \\
    &\ddots&      &      &  &      &  \\
    &      & 1    &      &  &      &  \\
    &      &\vdots&\ddots&  &      &  \\
    &      &   k  &\dots &1 &      &  \\
    &      &      &      &  &\ddots&  \\
    &      &      &      &  &      & 1
\end{bmatrix}=(\alpha_1,\dots,\alpha_i+k\alpha_j,\dots,\alpha_j,\dots,\alpha_n)
\end{aligned}
$$
由上诉看出：
$$
\begin{aligned}
&用P(j,i(k))左乘A，就相当于把A的第i行的k倍加到第j行上，其余行不变；\\
&用P(j,i(k))右乘A，就相当于把A的第j列的k倍加到第i列上，其余列不变；\\
&用P(i,j)左（右）乘A，就相当于把A的第i行（列）与第j行（列）互换，其余行（列）不变；\\
&用P(i(c))(c\not=0)左（右）乘A，就相当于用c乘A的第i行（列），其余行（列）不变。
\end{aligned}
$$
定理1：用初等矩阵左（右）乘一个矩阵A，就相当于A作了一次相应的初等行（列）变换。

5、对称矩阵

定义5：一个矩阵A如果满足$A'=A$，那么称A是**对称矩阵**。

命题4：设A、B都是数域K上的n级对称矩阵，则$A+B，kA(k\in K)$都是对称矩阵。

命题5：设A、B都是数域K上的n级对称矩阵，则AB为对称矩阵的充分必要条件是A与B可交换。

6、斜对称矩阵

定义6：一个矩阵A如果满足$A'=-A$，那么称A是**斜对称矩阵**。

命题6：数域K上奇数级斜对称矩阵的行列式等于0。

### 4.3 矩阵乘积的秩与行列式

1、定理1：设$A=(a_{ij})_{s \times n},B=(b_{ij})_{n \times m}，则：rank(AB)\leqslant min\{rank(A),rank(B)\}.$

2、定理2：设$A=(a_{ij})_{n \times n},B=(b_{ij})_{n \times n}，则：|AB|=|A||B|.$

3、定理3（Binet-Cauchy公式）：$A=(a_{ij})_{s \times n},B=(b_{ij})_{n \times s}，$
$$
\begin{aligned}
&(1)如果s>n，那么|AB|=0；\\
&(2)如果s\leqslant n，那么|AB|等于A的所有s阶子式与B的相应s阶子式的乘积之和，即\\
&|AB|=\sum_{1\leqslant v_1<v_2<\dots<v_s\leqslant n} A\begin{pmatrix}
   1,2,\dots,s \\
   v_1,v_2,\dots,v_s
\end{pmatrix}\cdot B\begin{pmatrix}
  v_1,v_2,\dots,v_s \\
   1,2,\dots,s
\end{pmatrix}.
\end{aligned}
$$
4、命题1：设$A=(a_{ij})_{s \times n},B=(b_{ij})_{n \times s}，设正整数r\leqslant s$，
$$
\begin{aligned}
&(1)如果r>n，那么AB的所有r阶子式都等于0；\\
&(2)如果r\leqslant n，那么AB的任一r阶子式为\\
&AB\begin{pmatrix}
  i_1,i_2,\dots,i_r \\
   j_1,j_2,\dots,j_r
\end{pmatrix}=\sum_{1\leqslant v_1<v_2<\dots<v_r\leqslant n} A\begin{pmatrix}
   i_1,i_2,\dots,i_r \\
   v_1,v_2,\dots,v_r
\end{pmatrix}\cdot B\begin{pmatrix}
  v_1,v_2,\dots,v_r \\
   j_1,j_2,\dots,j_r
\end{pmatrix}.
\end{aligned}
$$
5、矩阵A的一个子式如果行指标与列指标相同，那么称它为A的一个**主子式**。

### 4.4 可逆矩阵

1、定义1：对于数域K上矩阵A，如果存在数域K上矩阵B，使得
$$
AB=BA=I \tag{1}
$$
那么称A是**可逆矩阵**（或**非奇异矩阵**）。

2、定义2：如果A是可逆矩阵，那么适合（1）式的矩阵B称为A的**逆矩阵**，记作$A^{-1}$。$A^{-1}$是唯一的。

3、定理1：数域K上n级矩阵A可逆的充分必要条件是$|A|\not=0$。当A可逆时，
$$
A^{-1}=\frac 1 {|A|} A^*. \tag{2}
$$
称$A^{*}$为A的**伴随矩阵**。满足$AA^{*}=A^{*}A=|A|I$。

数域K上n级矩阵A可逆的充分必要条件汇总：
$$
\begin{aligned}
&数域K上n级矩阵A可逆 \\
\iff&|A|\not=0\\
\iff&A为满秩矩阵\\
\iff&A的行（列）向量组线性无关 \\
\iff&A的行（列）向量组为K^{n}的一个基\\
\iff&A的行（列）空间等于K^{n}\\
\iff&A可以表示成一些初等矩阵的乘积。
\end{aligned}
$$
命题1：设A与B都是数域K上的n级矩阵，如果$AB=I$，那么A与B都是可逆矩阵，并且$A^{-1}=B,B^{-1}=A$。

4、可逆矩阵的性质：
$$
\begin{aligned}
&性质1：单位矩阵I可逆，且I^{-1}=I。\\
&性质2：如果A可逆，那么A^{-1}也可逆，且(A^{-1})^{-1}=A。\\
&性质3：如果n级矩阵A、B都可逆，那么AB也可逆，并且(AB)^{-1}=B^{-1}A^{-1}。推广：(A_1A_2\dots A_s)^{-1}=A_s^{-1}\dots A_2^{-1}A_1^{-1}。\\
&性质4：如果A可逆，那么A'也可逆，并且(A')^{-1}=(A^{-1})'。\\
&性质5：可逆矩阵经过初等行变换化成的简化行阶梯形矩阵一定是单位矩阵。\\
&性质6：矩阵A可逆的充分必要条件是它可以表示成一些初等矩阵的乘积。\\
&性质7：用一个可逆矩阵左（右）乘一个矩阵A，不改变A的秩。
\end{aligned}
$$


5、**初等变换法**求逆矩阵：
$$
(A,I)\xrightarrow{\text{初等行变换}}(I,A^{-1})
$$

### 4.5 矩阵的分块

1、对于分块矩阵$A=\begin{bmatrix}A_1&A_2\\A_3&A_4 \end{bmatrix},A'=\begin{bmatrix}A_1'&A_3'\\A_2'&A_4' \end{bmatrix}$。

2、分块矩阵相乘需满足下列条件：
$$
\begin{aligned}
&(1)左矩阵的列组数等于右矩阵的行组数；\\
&(2)左矩阵每个列组所含列数等于右矩阵相应行组所含行数。
\end{aligned}
$$
3、命题1：$设A是s \times n矩阵，B是n \times m矩阵，B的列向量组为\beta_1,\beta_2,\dots,\beta_m。则$
$$
AB=A(\beta_1,\beta_2,\dots,\beta_m)=(A\beta_1,A\beta_2,\dots,A\beta_m).
$$
推论1：$设A_{s \times n}\not=0,B_{n \times m}的列向量组是\beta_1,\beta_2,\dots,\beta_m。则$
$$
AB=\bold 0\iff\beta_1,\beta_2,\dots,\beta_m 都是齐次线性方程组AX=\bold 0的解。
$$
推论2：$设A_{s \times n}\not=0,B_{n \times m}的列向量组是\beta_1,\beta_2,\dots,\beta_m;C_{s \times m}的列向量组是\delta_1,\delta_2,\dots,\delta_m。则$
$$
AB=C\iff\beta_i是线性方程组AX=\delta_i的一个解，i=1,2,\dots,m.
$$
4、分块矩阵的初等行变换：
$$
\begin{aligned}
&(1)把一个块行的左P倍（P是矩阵）加到另一个块行上，如\\
&\qquad \begin{bmatrix}A_1&A_2\\A_3&A_4 \end{bmatrix}\xrightarrow{(2)+P\cdot (1)}
\begin{bmatrix}A_1&A_2\\PA_1+A_3&PA_2+A_4 \end{bmatrix};\\
&(2)互换两个块行的位置；\\
&(3)用一个可逆矩阵左乘某一块行（为的是可以把所得到的分块矩阵变回原来的分块矩阵）。
\end{aligned}
$$
类似的有分块矩阵的初等列变换。

把单位矩阵分块，并经过一次分块矩阵的初等行（列）变换得到的矩阵称为**分块初等矩阵**。

5、分块对角矩阵：$diag\{A_1,A_2,\dots,A_s\},其中A_i是方阵,i=1,2,\dots,s.$

6、**分块上（下）三角矩阵**：主对角线上子矩阵都是方阵，而位于主对角线上（下）方的所有矩阵都为0。

性质：$\begin{vmatrix} A&0\\C&B\end{vmatrix}=|A||B|.$

7、命题2：$设A、B分别是s \times n、n \times s矩阵，则$
$$
\begin{aligned}
&(1)\begin{vmatrix} I_n&B\\ A&I_s\end{vmatrix}=|I_s-AB|;\\
&(2)\begin{vmatrix} I_n&B\\ A&I_s\end{vmatrix}=|I_n-BA|;\\
&(3)|I_s-AB|=|I_n-BA|.
\end{aligned}
$$
8、命题3：$设A=\begin{bmatrix}A_1&A_3\\0&A_2 \end{bmatrix}，其中A_1，A_2都是方阵。则A可逆当且仅当A_1，A_2都可逆，此时$
$$
A^{-1}=\begin{bmatrix}A_1^{-1}&-A_1^{-1}A_3A_2^{-1}\\0&A_2^{-1} \end{bmatrix}.
$$

### 4.6 正交矩阵$\cdot$欧几里得空间$R^n$

1、定义1：实数域上的n级矩阵A如果满足：$AA'=I$，那么称A是正交矩阵。

命题1：实数域上的n级矩阵A是正交矩阵
$$
\begin{aligned}
&\iff AA'=I\\
&\iff A可逆，且A^{-1}=A'\\
&\iff A'A=I
\end{aligned}
$$
正交矩阵具有下列性质：
$$
\begin{aligned}
&(1)I是正交矩阵；\\
&(2)若A和B是正交矩阵，则AB也是正交矩阵；\\
&(3)若A是正交矩阵，则A^{-1}（即A'）也是正交矩阵；\\
&(4)若A是正交矩阵，则|A|=1或-1。
\end{aligned}
$$
命题2：设实数域上n级矩阵A的行向量组为$\gamma_1,\dots,\gamma_n$；列向量组为$\alpha_1,\dots,\alpha_n$。则
$$
\begin{aligned}
&(1)A为正交矩阵当且仅当A的行向量组满足：\gamma_i\gamma_j'=\begin{cases}1,\qquad 当i=j,\\0,\qquad 当i\not=j;\end{cases}\\
&(1)A为正交矩阵当且仅当A的列向量组满足：\alpha_i'\alpha_j=\begin{cases}1,\qquad 当i=j,\\0,\qquad 当i\not=j.\end{cases}
\end{aligned}
$$
引用Kronecker记号$\delta_{ij},\delta_{ij}=\begin{cases}1,\qquad 当i=j,\\0,\qquad 当i\not=j.\end{cases}$。故命题2可简记为：
$$
\begin{aligned}
&(1)\gamma_i\gamma_j'=\delta_{ij},1\leqslant i,j\leqslant n; \\
&(2)\alpha_i'\alpha_j=\delta_{ij},1\leqslant i,j\leqslant n;
\end{aligned}
$$


2、定义2：$在R^n中，任给\alpha=(a_1,a_2,\dots,a_n),\beta=(b_1,b_2,\dots,b_n)，规定$
$$
(\alpha,\beta)\xlongequal{\text{def}}a_1b_1+a_2b_2+\dots+a_nb_n,\tag{1}
$$
这个二元实值函数$(\alpha,\beta)称为R^n$的一个**内积**（通常也称为**标准内积**）。（1）式可写为$(\alpha,\beta)=\alpha\beta'$.

可验证$R^n$的标准内积具有以下性质：
$$
\begin{aligned}
&(1)(\alpha,\beta)=(\beta,\alpha)，对称性\\
&(2)(\alpha+\gamma,\beta)=(\alpha,\beta)+(\gamma,\beta)，线性性1\\
&(3)(k\alpha,\beta)=k(\alpha,\beta)，线性性2\\
&(4)(\alpha,\alpha)\geqslant 0，等号成立当且仅当\alpha=\bold 0。（正定性）
\end{aligned}
$$
定义了内积之后，n维向量空间$R^n$就被称为一个**欧几里得空间**。

在欧几里得空间$R^n$中规定向量$\alpha 的长度：|\alpha|\xlongequal{\text{def}}\sqrt{(\alpha,\alpha)}.$

长度为1的向量称为单位向量，把非零向量$\alpha$乘以$\frac 1 {|\alpha|}$称为把**$\alpha$单位化**。

如果$(\alpha,\beta)=0$，那么称$\alpha与\beta$是**正交**的，记作$\alpha \bot \beta$。非零向量组成的向量组如果向量两两正交，则称为**正交向量组**。类似可定义**正交单位向量组**。

命题3：欧几里得空间$R^n$中，正交向量组一定是线性无关的。

根据命题3得，欧几里得空间$R^n$ 中，n个向量组成的正交向量组一定是$R^n$的一个基，称它为**正交基**。n个单位向量组成的向量组称为**标准正交基**。

命题4：实数域上n级矩阵A是正交矩阵的充分必要条件为：A的行（列）向量组是欧几里得空间$R^n$的一个标准正交基。

3、定理1：$设\alpha_1,\dots,\alpha_s是欧几里得空间R^n中一个线性无关的向量组，令$
$$
\begin{aligned}
&\beta_1=\alpha_1\\
&\beta_2=\alpha_2-\frac {(\alpha_2,\beta_1)} {(\beta_1,\beta_1)} \beta_1,\\
&\dots\\
&\beta_s=\alpha_s-\sum_{j=1}^{s-1} \frac {(\alpha_s,\beta_j)} {(\beta_j,\beta_j)} \beta_j,
\end{aligned}\tag{2}
$$
$则\beta_1,\beta_2,\dots,\beta_s是正交向量组，并且\beta_1,\beta_2,\dots,\beta_s与\alpha_1,\dots,\alpha_s等价。$

定理1称为**施密特（Schmidt）正交化过程**。只要再进行单位化，就能得到正交单位向量组，即$R^n$的标准正交基。

### 4.7 从$K^n到K^s$的线性映射

1、定义1：设$S和S'$是两个集合，如果存在一个对应法则$f$，使得集合$S$中每一个元素a，都有集合$S'$中唯一确定的元素b与之对应，那么称$f$是集合$S$到$S'$的一个**映射**，记作
$$
\begin{aligned}
f:&S\rightarrow S'\\&a\mapsto b,
\end{aligned}
$$
其中，b称为a在$f$下的**象**，a称为b在$f$下的**一个原象**。b在$f$下的**原象集**记作$f^{-1}(b)。$a在$f$下的象用符号$f(a)$或$fa$表示，于是映射$f$也可以记成
$$
f(a)=b,a\in S
$$
2、设$f$是集合S到集合S'的一个映射，则把S叫做映射$f$的**定义域**，把S'叫做$f$的**陪域**。S的所有元素在$f$下的象组成的集合叫做$f$的**值域**或**$f$的象**，记作$f(S)$或Im$f$。即
$$
f(S)=\text{Im}f\xlongequal{\text{def}}\{f(a)\,|\,a\in S\}=\{b\in S'\,|\,存在a\in S使f(a)=b\}.
$$
3、设$f$是集合S到集合S'的一个映射，如果$f(S)=S'$，那么称$f$是**满射**（或$f$是S到S'上的映射）。$f$是满射当且仅当$f$的陪域中每一个元素都有至少一个原象。

如果映射$f$的定义域S中不同的元素的象也不同，那么称$f$是**单射**（或$f$是一对一映射）。$f$是单射当且仅当从$a_1,a_2\in S$且$f(a_1)=f(a_2)$可以推出$a_1=a_2。$

如果映射$f$既是单射，又是满射，那么称$f$是**双射**（或$f$是S到S'的一个一一对应）。$f$是双射当且仅当陪域中每一个元素都有唯一的一个原象。

映射$f$与映射$g$称为**相等**，如果他们的定义域相等，陪域相等，并且对应法则相同。（$即\forall x\in S,有f(x)=g(x)$）。

集合S到自身的一个映射，通常称为S上的一个**变换**。

4、定义2：映射$f:S\rightarrow S$，如果把S中每一个元素对应到它自身，即$\forall x\in S,有f(x)=x$，那么称$f$是**恒等映射**（或S上的**恒等变换**），记作：$1_s$。

5、定义3：相继施行映射$g:S\rightarrow S'和f:S'\rightarrow S''，得到S到S''$的一个映射，称为$f与g$的**乘积**（或**合成**），记作$fg$。即
$$
(fg)(a)\xlongequal{\text{def}}f(g(a)),\forall a\in S.
$$
定理1：映射的乘法适合结合律。即如果$h:S\rightarrow S',g:S'\rightarrow S'',f:S''\rightarrow S'''$，那么$f(gh)=(fg)h.$

注意映射的乘法不适合交换律，但对于$f:S\rightarrow S',有f1_s=1_sf=f.$

6、定义4：设$f:S\rightarrow S'$，如果存在一个映射$g:S'\rightarrow S使得fg=gf=1_s$，那么称映射$f$是可逆的，此时称$g是f$的一个**逆映射**。

定理2：映射$f:S\rightarrow S'$是可逆的充分必要条件为$f$是双射。

7、定义5：数域K上的向量空间$K^n 到K^s$的一个映射$\sigma$如果保持加法和数量乘法，即$\forall \alpha,\beta \in K^n,k\in K$，有
$$
\begin{aligned}
\sigma(\alpha+\beta)&=\sigma(\alpha)+\sigma(\beta),\\
\sigma(k\alpha)&=k\sigma(\alpha),
\end{aligned}
$$
那么称$\sigma是K^n 到K^s$的一个**线性映射**。

设A是数域K上$s \times n$矩阵，令
$$
\begin{aligned}
A:&K^n\rightarrow K^s\\&\alpha\mapsto A\alpha,
\end{aligned}\tag{1}
$$
则容易验证A是$\sigma是K^n 到K^s$的一个线性映射。

事实1：数域K上n元线性方程组$AX=\beta$有解
$$
\begin{aligned}
\iff&存在\gamma \in K^n,使得A\gamma=\beta\\
\iff&存在\gamma \in K^n,使得A(\gamma)=\beta\\
\iff&\beta \in \text{Im}A.
\end{aligned}
$$
事实2：设数域K上$s \times n$矩阵A的列向量组是$\alpha_1,\dots,\alpha_n$，则
$$
\begin{aligned}
&\beta\in \text{Im}A\\
\iff&线性方程组AX=\beta有解\\
\iff&\beta \in <\alpha_1,\dots,\alpha_n>.
\end{aligned}
$$
因此$\qquad \text{Im}A=<\alpha_1,\dots,\alpha_n>$

即，由（1）式定义的映射A的象（值域）等于矩阵A的列空间，从而Im$A$是$K^s$的一个子空间。

事实3：设数域K上齐次线性方程组$AX=\bold 0$的解空间是W，则
$$
\eta \in W \iff A\eta=\bold 0 \iff A(\eta)=\bold 0.
$$
8、定义6：设$\sigma 是K^n到K^s$的一个映射，$K^n$的一个子集$\{\alpha \in K^n|\sigma(\alpha)=\bold 0\}$称为$\sigma$的**核**，记作：Ker $\sigma$

容易验证Ker $\sigma$是$K^n$的一个子空间。

由（1）式定义的线性映射A的核等于齐次线性方程组$AX=\bold 0$的解空间。即：Ker $\sigma=W$

综上，有：
$$
dim \,\text{Ker}\,A+dim\,\text{Im}\,A=dim\,K^n.
$$

## 5 矩阵的相抵与相似 

### 5.1 等价关系与集合的划分

1、设S,M是两个集合，则集合  $\{(a,b)|a \in S,b \in W\}$  称为S与M的**笛卡儿积**，记作：$S \times M$。

2、定义1：设S是一个非空集合，我们把$S \times S$的一个子集W叫做S上的一个**二元关系**。如果$a,b)\in W$，那么称a与b有W关系；反之没有W关系。当a与b有W关系时，记作aWb，或$a\sim b$。

3、定义2：集合S上的一个二元关系$\sim$如果具有下述性质：$\forall a,b,c\in S$，有
$$
\begin{aligned}
&(1)a\sim a &（反身性）；\\
&(2)a\sim b\implies b\sim a& （对称性）；\\
&(3)a\sim b且b\sim c \implies a\sim c &（传递性）。
\end{aligned}
$$
那么称$\sim$是S上的一个**等价关系**。

4、定义3：设$\sim$是S上的一个等价关系，$a\in S$，令
$$
\bar{a}\xlongequal{\text{def}}\{x\in S|x\sim a\},
$$
则称$\bar{a}$是由$a$确定的**等价类**。

事实1：$a\in \bar{a}于是也把\bar{a}称为a的等价类。$

事实2：$x\in bar{a}\iff x\sim a.$

事实3：$\bar{x}=\bar{y}\iff x\sim y.$

5、定理1：设$\sim$是集合S上的一个等价关系，任取$a,b\in S$，则$\bar{a}=\bar{b}$或者$\bar{a}\cap\bar{b}=\varnothing$.

6、定义4：如果集合S是一些非空子集$S_i（i\in I，这里I表示指标集）$的并集，并且其中不相等的子集一定不相交，那么称集合$\{S_i|i\in I\}$是S的一个**划分**，记作：$\pi(S)$。

7、定理2：设$\sim$是集合S上的一个等价关系，则所有等价类组成的集合是S的一个划分，记作：$\pi_\sim(S)$。

8、定义5：设$\sim$是集合S上的一个等价关系。由所有等价类组成的集合称为S对于关系$\sim$的**商集**，记作：$S/\sim$。

### 5.2 矩阵的相抵

1、定义1：对于数域K上$s \times n$矩阵A和B，如果从A经过一系列初等行变换和初等列变换能变成矩阵B，那么称A与B是**相抵**的，记作：$A\overset{相抵}{\sim}B$。

容易验证相抵是$M_{s \times n}(K)$上的一个等价关系。在相抵关系下，矩阵A的等价类称为A的**相抵类**。

事实1：数域K上$s \times n$矩阵A和B相抵
$$
\begin{aligned}
\iff&A可以经过初等行变换和初等列变换变成B，\\
\iff&存在K上s级初等矩阵P_1,P_2,\dots,P_t与n级初等矩阵Q_1,Q_2,\dots,Q_m，使得\\
&P_t\dots P_2P_1AQ_1Q_2\dots Q_m=B.\\
\iff&存在K上s级可逆矩阵P与n级可逆矩阵Q，使得：\\
&PAQ=B.&(1)
\end{aligned}
$$
2、定理1：设数域K上$s \times n$矩阵A的秩为r。如果$r>0$，那么A相抵于下述形式的矩阵：
$$
\begin{pmatrix}
I_r&0\\
0&0
\end{pmatrix},\tag{2}
$$
称矩阵（2）为A的**相抵标准形**；如果r=0，那么A相抵于零矩阵，此时称A的相抵标准形是零矩阵。

3、定理2：数域K上$s \times n$矩阵A和B相抵当且仅当它们的秩相等。

4、推论1：设数域K上$s \times n$矩阵A的秩为$r(r>0)$，则存在K上的s级、n级可逆矩阵P、Q，使得
$$
A=P\begin{pmatrix}I_r&0\\0&0\end{pmatrix}Q.\tag{3}
$$

### 5.3 广义逆矩阵

1、定理1：设A是数域K上$s \times n$非零矩阵，则矩阵方程
$$
AXA=A\tag{1}
$$
一定有解。如果$tank(A)=r$，并且
$$
A=P\begin{pmatrix}I_r&0\\0&0\end{pmatrix}Q.\tag{2}
$$
其中P、Q分别是K上s级、n级可逆矩阵，那么矩阵方程（2）的通解为
$$
X=Q^{-1}\begin{pmatrix}I_r&B\\C&D\end{pmatrix}P_{-1}\tag{3}
$$
其中B、C、D分别是数域K上任意的$r \times (s-r),(n-r) \times r,(n-r)\times (s-r)$矩阵。

2、定义1：设A是数域K上$s \times n$矩阵，矩阵方程AXA=A的每一个解都称为A的一个**广义逆矩阵**，简称A的**广义逆**，用$A^-$表示A的任意一个广义逆。

任意一个$s \times n$矩阵都是$0_{s \times n}$的广义逆。

3、定理2（非齐次线性方程组的相容定理）：非齐次线性方程组$AX=\beta$有解的充分必要条件是：
$$
\beta=AA^-\beta.\tag{4}
$$
4、定理3（非齐次线性方程组的解的结构定理）：非齐次线性方程组$AX=\beta$有解时，它的通解为：
$$
X=A^-\beta.\tag{5}
$$


5、定理4（齐次线性方程组的解的结构定理）：数域K上n元齐次线性方程组AX=**0**的通解为：
$$
X=(I_n-A^-A)Z.\tag{6}
$$
其中$A^-$是A的任意给定的一个广义逆，Z取遍$K^n$中任意列向量。

推论1：设数域K上n元非齐次线性方程组$AX=\beta$有解，则它的通解为
$$
X=A^-\beta+(I_n-A^-A)Z.\tag{7}
$$
其中$A^-$是A的任意给定的一个广义逆，Z取遍$K^n$中任意列向量。

6、定义2：设A是复数域上$s \times n$矩阵，矩阵方程组
$$
\begin{cases}
AXA&=A\\
XAX&=X\\
(AX)^*&=AX\\
(XA)^*&=XA
\end{cases}\tag{8}
$$
称为A的**Penrose 方程组**，它的解称为A的**Moore-Penrose 广义逆**，记作：$A^+$。（8）式中$(AX)^*$表示把AX的每个元素取共轭复数得到的矩阵再转置。

7、定理5：如果A是复数域上$s \times n$非零矩阵，A的 Penrose 方程组总是有解，并且它的解唯一。设A=BC，其中B、C分别是列满秩与行满秩矩阵，则 Penrose 方程组的唯一解是
$$
X=C^*(CC^*)^{-1}(B^*B)^{-1}B^*.\tag{9}
$$

### 5.4 矩阵的相似

1、定义1：设A与B都是数域K上n级矩阵，如果存在数域K上一个n级可逆矩阵P，使得
$$
P^{-1}AP=B,\tag{1}
$$
那么称A与B是**相似**的，记作：$A\sim B$。

相似关系是一种等价关系，相似关系下的等价类称为**相似类**。相似具有下列性质：

性质1：如果$B_1=P^{-1}A_1P,\,B_2=P^{-1}A_2P$，那么
$$
\begin{aligned}
B_1+B_2&=P^{-1}(A_1+A_2)P,\\
B_1B_2&=P^{-1}(A_1A_2)P,\\
B_1^m&=P^{-1}A_1^mP,
\end{aligned}
$$
其中m是正整数。

性质2：相似的矩阵其行列式的值相等。

性质3：相似的矩阵或者都可逆，或者都不可逆；当他们可逆时，它们的你矩阵也相似。

性质4：相似的矩阵有相等的秩。

2、定义2：n级矩阵$A=(a_{ij})$的主对角线上元素的和称为A的**迹**，记作 tr(A)。即
$$
tr(A)=a_{11}+a_{22+\dots+a_{nn}}\tag{2}
$$
命题1：矩阵的迹具有下列性质：
$$
\begin{aligned}
tr(A+B)&=tr(A)+tr(B),\\
tr(kA)&=k\cdot tr(A),\\
tr(AB)&=tr(BA).
\end{aligned}
$$
由此可见，矩阵的迹是从矩阵乘法的非交换性中提取的可交换的量。

性质5：相似的矩阵有相等的迹。

性质2、4、5表明：矩阵的行列式、秩、迹都是相似关系下的不变量，简称为**相似不变量**。

3、如果n级矩阵A能够相似于一个对角矩阵，那么称A**可对角化**。

定理1：数域K上n级矩阵可对角化的充分必要条件是，$K^n$中有n个线性无关的列向量$\alpha_1,\alpha_2,\dots,\alpha_n$，以及K中有n个数$\lambda_1,\lambda_2,\dots,\lambda_n$（它们之中有些可能相等），使得
$$
A\alpha_i=\lambda_i\alpha_i,\qquad i=1,2,\dots,n.\tag{3}
$$
这时，令$P=（\alpha_1,\alpha_2,\dots,\alpha_n）$，则
$$
P^{-1}AP=diag\{\lambda_1,\lambda_2,\dots,\lambda_n\}.\tag{4}
$$

### 5.5 矩阵的特征值和特征向量

1、定义1：设A是数域K上n级矩阵，如果$K^n$中有非零列向量$\alpha$，使得
$$
A\alpha=\lambda_0\alpha,且\lambda_0\in K,
$$
那么称$\lambda_0$是A的一个**特征值**，称向量$\alpha$是A的属于特征值$\lambda_0$的一个**特征向量**。

如果$\alpha$是A的属于特征值$\lambda_0$的一个特征向量，那么显然，当$k\not=0时，k\alpha$也是A的属于特征值$\lambda_0$的一个特征向量。

注意：零向量不是A的特征向量。
$$
\begin{aligned}
&\lambda_0是A的一个特征值，\alpha是A的属于\lambda_0的一个特征向量\\
\iff&A\alpha=\lambda_0\alpha,\alpha\not=\bold 0,\lambda_0\in K\\
\iff&(\lambda_0I-A)\alpha=\bold 0,\alpha\not=\bold 0,\lambda_0\in K\\
\iff&\alpha 是齐次线性方程组(\lambda_0I-A)X=\bold 0的一个非零解，\lambda_0\in K\\
\iff&|\lambda_0I-A|=0,\alpha 是(\lambda_0I-A)X=\bold 0的一个非零解，\lambda_0\in K\\
\iff&\lambda_0是多项式|\lambda I-A|在K中的一个根，\alpha 是(\lambda_0I-A)X=\bold 0的一个非零解。
\end{aligned}
$$
把$|\lambda  I-A|$称为A的**特征多项式**。

2、定理1：设A是数域K上n级矩阵，则
$$
\begin{aligned}
&(1)\lambda_0 是A的一个特征值当且仅当\lambda_0是A的特征多项式|\lambda  I-A|在K中的一个根；\\
&(2)\alpha 是A的属于特征值\lambda_0的一个特征向量当且仅当\alpha是齐次线性方程组(\lambda_0I-A)X=\bold 0的一个非零解。
\end{aligned}
$$
设$\lambda_0$是A的一个特征值，把齐次线性方程组$(\lambda_0I-A)X=\bold 0$的解空间称为A的属于$\lambda_0$的**特征子空间**，其中全部非零向量就是A的属于$\lambda_0$的全部特征向量。

相似矩阵性质：

性质1：相似的矩阵具有相等的特征多项式。

性质2：相似的矩阵有相同的特征值（包括重复特征值数量，简称重数相同）。

由性质1、2看出，矩阵的特征多项式和特征值都是相似不变量。

命题1：设A是数域K上n级矩阵，则A的特征多项式$|\lambda  I-A|$是一个n次多项式，$\lambda^n$的系数是1，$\lambda^{n-1}$的系数是等于-tr(A)，常数项为$(-1)^n|A|，\lambda^{n-k}$的系数为A的所有k阶主子式的和乘以$(-1)^k,1\leqslant k<n$。

3、定义2：设A是数域K上n级矩阵，$\lambda_1$是A的一个特征值。把A的属于$\lambda_1$的特征子空间的维数叫做特征值$\lambda_1$的**几何重数**，而把$\lambda_1$作为作为A的特征多项式的根的重数叫做$\lambda_1$的**代数重数**，把代数重数简称为重数。

命题2：设$\lambda_1$是数域K上n级矩阵A的一个特征值，则$\lambda_1$的几何重数不超过它的代数重数。

### 5.6 矩阵可对角化的条件

1、定理1：数域K上n级矩阵A可对角化的充分必要条件是A有n个线性无关的特征向量$\alpha_1,\alpha_2,\dots,\alpha_n$，此时
$$
\begin{aligned}
&令&P&=(\alpha_1,\alpha_2,\dots,\alpha_n),\\
&则&P^{-1}AP&=diag\{\lambda_1,\lambda_2,\dots,\lambda_n \},
\end{aligned}
$$
其中$\lambda_i$是$\alpha_i$所属的特征值，$i=1,2,\dots,n$。上述对角矩阵称为A 的**相似标准形**，除了主对角线上元素的排列次序外，A的相似标准形是唯一的。

2、定理2：设$\lambda_1,\lambda_2$是数域K上n级矩阵A的不同的特征值，$\alpha_1,\alpha_2,\dots,\alpha_s与\beta_1,\beta_2,\dots,\beta_r$分别是A的属于$\lambda_1,\lambda_2$的线性无关的特征向量，则$\alpha_1,\alpha_2,\dots,\alpha_s,\beta_1,\beta_2,\dots,\beta_r$线性无关。

3、定理3：设$\lambda_1,\lambda_2,\dots,\lambda_m$是数域K上n级矩阵A的不同的特征值，$\alpha_{j1},\dots,\alpha_{jr_j}$是A的属于$\lambda_j$的线性无关的特征向量，$j=1,2,\dots,m$。则向量组
$$
\alpha_{11},\dots,\alpha_{ar_1},\dots\dots,\alpha_{m1},\dots,\alpha_{mr_m}
$$
线性无关。

推论1：n级矩阵A的属于不同特征值的特征向量是线性无关的。

4、定理4：数域K上n级矩阵A可对角化的充分必要条件是：A的属于不同特征值的特征子空间的维数之和等于n。

推论2：数域K上n级矩阵A如果有n个不同的特征值，那么A可对角化。

5、定理5：数域K上n级矩阵A可对角化的充分必要条件是：A的特征多项式的全部复根都属于K，并且A的每个特征值的几何重数等于它的代数重数。

### 5.7 实对称矩阵的对角化

1、定义1：实数域上的矩阵简称为实对称矩阵。

定理1：实对称矩阵的特征多项式的每一个复根都是实数，从而它们都是特征值。

2、定理2：实对称矩阵A的属于不同特征值的特征向量是正交的。

3、定义2：如果对于n级实矩阵A、B，存在一个n级正交矩阵T，使得$T^{-1}AT=B$，那么称A**正交相似**于B。

定理3：实对称矩阵一定正交相似于对角矩阵。

命题1：如果n级实矩阵A正交相似于一个对角矩阵D，那么A一定是对称矩阵。

命题2：两个n级实对称矩阵正交相似的充分必要条件是它们相似。

## 6 二次型$\cdot$矩阵的合同

### 6.1 二次型及其标准形

1、定义1：数域K上一个**n元二次型**是系数在K中的n个变量的二次齐次多项式，它的一般形式是
$$
\begin{aligned}
&f(x_1,x_2,\dots,x_n)=&a_{11}x_1^2+2a_{12}x_1x_2+2a_{13}x_1x_3+\cdots+2a_{1n}x_1x_n&\\
&&+a_{22}x_2^2+2a_{23}x_2x_3+\cdots+2a_{2n}x_2x_n&\\
&&+\cdots\qquad\cdots\qquad\cdots\qquad&\\
&&+a_{nn}x_n^2
\end{aligned}\tag{1}
$$
(1)式也可以写成
$$
f(x_1,x_2,\dots,x_n)=\sum_{i=1}^n\sum_{j=1}^na_{ij}x_ix_j,\tag{2}
$$
其中$a_{ij}=a_{ji},1\leqslant i,j\leqslant n$。把（2）式中的系数按原来顺序排成一个n级矩阵A：
$$
A=\begin{bmatrix} 
a_{11}&a_{12}&a_{13}&\cdots&a_{1n}\\
a_{21}&a_{22}&a_{23}&\cdots&a_{2n}\\
\vdots&\vdots&\vdots&&\vdots\\
a_{n1}&a_{n2}&a_{n3}&\cdots&a_{nn}
\end{bmatrix},\tag{3}
$$
则称A是**二次型$f(x_1,x_2,\dots,x_n)$的矩阵**，它是对称矩阵。显然二次型$f(x_1,x_2,\dots,x_n)$的矩阵是唯一的。令
$$
X=\begin{bmatrix}x_1\\x_2\\\vdots\\x_n \end{bmatrix},\tag{4}
$$
则二次型（1）可写成
$$
f(x_1,x_2,\dots,x_n)=X'AX,\tag{5}
$$
其中A是二次型$f(x_1,x_2,\dots,x_n)$的矩阵。

令$Y=(y_1,y_2,\cdots,y_n)'$，设C是数域K上的n级可逆矩阵，则关系式
$$
X=CY\tag{6}
$$
称为变量$x_1,x_2,\dots,x_n$到变量$y_1,y_2,\cdots,y_n$的一个**非退化线性变换**。

2、定义2：数域K上两个n元二次型$X'AX与Y'BY$，如果存在一个非退化线性变换$X=CY$，把$X'AX变成Y'BY$，那么称二次型$X'AX与Y'BY$**等价**，记作：$X'AX\cong Y'BY$。

3、定义3：数域K上两个n级矩阵A与B，如果存在K上一个n级可逆矩阵C，使得
$$
C'AC=B,\tag{7}
$$
那么称A与B**合同**，记作：$A\backsimeq B$。

4、命题1：数域K上两个n元二次型$X'AX与Y'BY$等价当且仅当n级对称矩阵A与B合同。

5、合同关系下，A的等价类称为A的**合同类**。

6、如果二次型$X'AX$等价于一个只含平方项的二次型，那么这个只含平方项的二次型称为$X'AX$的一个**标准形**。

7、如果对称矩阵A合同于一个对角矩阵，那么这个对角矩阵称为A的一个**合同标准形**。

8、命题2：实数域上n元二次型$X'AX$有一个标准形为
$$
\lambda_1y_1^2+\lambda_2y_2^2+\cdots+\lambda_ny_n^2,\tag{8}
$$


其中$\lambda_1,\lambda_2,\cdots,\lambda_n$是A的全部特征值。

9、如果T是正交矩阵，那么变量的替换$X=TX$称为**正交替换**。

10、引理1：设A、B都是数域K上n级矩阵，则A合同于B当且仅当A经过一系类成对初等行、列变换可以变成B，此时对$I$只作其中的初等列变换得到的可逆矩阵C，就使得$C'AC=B$。

定理1：数域K上任一对称矩阵都合同于一个对角矩阵。

11、定理2：数域K上任一n元二次型都等价于一个只含平方项的二次型。

命题3：数域K上n元二次型$X'AX$的任一标准形中，系数不为0的平方项个数等于它的矩阵A的秩，这个秩也称为**二次型$X'AX$的秩**。

### 6.2 实二次型的规范型

n元二次型$X'AX$经过一个适当的非退化线性替换$X=CY$可以化成下述形式的标准形：
$$
d_1y_1^2+\cdots+d_py_p^2-d_{p+1}y_{p+1}^2-\cdots-d_ry_r^2,\tag{1}
$$
其中$d_i>0,i=1,2,\cdots,r$。易知这个二次型的秩为r。再作一个非退化线性替换：
$$
\begin{aligned}
y_i&=\frac 1 {\sqrt{d_i}}z_i,\qquad i=1,2,\cdots,r.\\
y_j&=z_j,\qquad j=r+1,\cdots,n.
\end{aligned}\tag{2}
$$
则二次型（1）可变成
$$
z_1^2+\cdots+z_p^2-z_{p+1}^2-\cdots-z_r^2.\tag{3}
$$
因此二次型$X'AX$有形如（2）式的一个标准形，称它为二次型$X'AX$的**规范形**，它的特征是：只含平方项，且平方项的系数为1.-1或0；系数为1的平方项都在前面。实二次型$X'AX$的规范形（2）被两个自然数p和r决定。

若$X'AX$为复二次型，由于复数域负数可开根号，在经过形如（2）式的非线性退化过程可消去每项的正负性，从而得到下述形式标准形：
$$
z_1^2+z_2^2+\cdots+z_r^2.\tag{4}
$$
把这个标准形叫做复二次型$X'AX$的规范形。它的特征是：只含平方项，且平方项的系数为1或0.显然，复二次型$X'AX$的规范形完全由它的秩决定。

1、定理1（惯性定理）：n元实二次型$X'AX$的规范形是唯一的。

2、定义1：在实二次型$X'AX$的规范形中，系数为+1的平方项个数为p称为$X'AX$的**正惯性指数**，系数为-1的平方项个数r-1称为$X'AX$的**负惯性指数**；正惯性指数减去负惯性指数所得的差2p-r称为$X'AX$的**符号差**。

命题1：两个n元实二次型等价
$$
\begin{aligned}
\iff&它们的规范形相同\\
\iff&它们的秩相等，并且正惯性指数也相等。
\end{aligned}
$$
推论1：任一n级实对称矩阵A合同于对角矩阵$diag\{1,\cdots,1,-1,\cdots,-1,0,\cdots,0\}$，其中1的个数等于$X'AX$的正惯性指数，-1的个数等于$X'AX$的负惯性指数（分别把它们称为A的正惯性指数和负惯性指数），这个对角矩阵称为A的**合同规范形**。

推论2：两个n级实对称矩阵合同等价于：它们的秩相等，并且正惯性指数也相等。秩和正惯性指数是合同关系下的一组完全不变量。

3、定理2：复二次型$X'AX$的规范形是唯一的。

命题2：两个n元复二次型等价
$$
\begin{aligned}
\iff&它们的规范形相同\\
\iff&它们的秩相等。
\end{aligned}
$$


推论3：任一n级复对称矩阵A合同于对角阵：
$$
\begin{pmatrix}I_r&0\\0&0 \end{pmatrix},
$$
其中r=rank(A)。

推论4：两个n级复对称矩阵合同等价于：它们的秩相等。

### 6.3 正定二次型与正定矩阵

1、定义1：实二次型$X'AX$称为**正定**的，如果对于$R^n$中任意非零列向量$\alpha$，都有$\alpha 'A\alpha>0$。

2、定理1：n元实二次型$X'AX$是正定的当且仅当它的正惯性指数等于n。

推论1：n元实二次型$X'AX$​是正定的
$$
\begin{aligned}
\iff&它的规范形为：y_1^2+y_2^2+\cdots+y_n^2\\
\iff&它的标准形中n个系数全大于0
\end{aligned}
$$
3、定义2：实对称矩阵A称为正定的，如果实二次型$X'AX$是正定的。即对于$R^n$中任意非零列向量$\alpha$，有$\alpha 'A\alpha>0$。

4、定理2：n级实对称矩阵A是正定的
$$
\begin{aligned}
\iff&A的正惯性指数等于n\\
\iff&A\backsimeq I\\
\iff&A的合同标准形中主对角元全大于0\\
\iff&A的特征值全大于0
\end{aligned}
$$
推论2：与正定矩阵合同的实对称矩阵也是正定矩阵。

推论3：与正定二次型等价的实二次型也是正定的，从而非退化线性替换不改变实二次型的正定性。

推论4：正定矩阵的行列式大于0.

5、定理3：实对称矩阵A是正定的充分必要条件是：A的所有顺序主子式全大于0。

推论5：实二次型$X'AX$是正定的充分必要条件是：A的所有顺序主子式全大于0。

6、定义3：n元实二次型$X'AX$称为是**半正定（负定，半负定）**的，如果对于$R^n$中任意非零列向量$\alpha$，有
$$
\alpha 'A\alpha\geqslant0(\alpha 'A\alpha<0,\alpha 'A\alpha\leqslant0)
$$
如果$X'AX$既不是半正定的，又不是半负定的，那么称它是**不定的**。

定义4：实对称矩阵A称为**半正定（负定，半负定，不定）**的，如果实二次型$X'AX$是**半正定（负定，半负定，不定）**的。

7、定理4：
$$
\begin{aligned}
&(1)n元实二次型X'AX是半正定的\\
\iff &(2)它的正惯性指数等于它的秩\\
\iff&(3)它的规范形是y_1^2+y_2^2+\cdots+y_n^2(0\leqslant r\leqslant n)\\
\iff&(4)它的标准形中n个系数全非负。
\end{aligned}
$$
推论6：
$$
\begin{aligned}
&实对称矩阵A是半正定的\\
\iff&A\backsimeq \begin{pmatrix}I_r&0\\0&0\end{pmatrix}，其中r=rank(A)\\
\iff&A的合同标准形中n个系数全非负\\
\iff&A的特征值全非负。
\end{aligned}
$$
8、定理5：实对称矩阵A是半正定的当且仅当A的所有主子式全非负。

9、定理6：实对称矩阵A负定的充分必要条件是：它的奇数阶顺序主子式全小于0，偶数阶顺序主子式全大于0。

10、何塞矩阵（略）。# 高等代数（上）
## 1 线性方程组的解法

### 1.1 解线性方程组的矩阵消元法

1、线性方程组：左端为未知量x的一次齐次式，右端是常数。关键词：系数、常数项、n元线性方程组、解集  

2、线性方程组的初等变换：1）把一个方程的倍数加到另一个方程上；2）互换两个方程位置；3）用一个非零数乘其中一个方程  

3、关键词：阶梯型方程组、简化阶梯型方程组、增广矩阵、系数矩阵、零矩阵、方阵、m级矩阵（方阵）、矩阵的初等变换  

4、阶梯型矩阵：1）零行在下方（如果有零行的话）；2）非零行从左边起第一个不为0的元素（称为主元），它们的列指标随行指标的递增而严格增大。  

5、简化行阶梯形矩阵：1）是阶梯型矩阵；2）非零行的主元为1；3）主元所在列的其余元素为0。  

6、定理1：任意一个矩阵都可以经过一系类初等行变换化成阶梯形矩阵。   
证明：  

7、推论1：任意一个矩阵都可以经过一系类初等行变换化成简化阶梯形矩 

8、线性方程组的一般解：以主元为系数的未知量称为主变量，其余未知量为自由未知量，一般解就是用含自由未知量的式子表示主变量。  

### 1.2线性方程组的解的情况及其判别准则

1、定理1：系数为有理数（或实数、复数）的你元线性方程组的解的情况只有三种可能：1）无解、2）有唯一解、3）有无穷多个解。  

<strong>高斯-约当</strong>算法：  

```mermaid
graph TD
01["线性方程组的增广矩阵"]-->| 初等行变换|02["阶梯形矩阵"]
02-->03{"是否出现“0=d?”"}
03-->|是|04["原方程无解"]
03-->|否 初等行变换|05["简化行阶梯形矩阵"]
05-->06{"非零行数目=未知量数目？"}
06-->|是|07["原方程有唯一解"]
06-->|否 初等行变换|08["有无穷多个解"]
```

如果一个线性方程组有解，那么称它是相容的；否则，称它是不相容的。关键词：齐次线性方程组、零解、非零解  

2、推论1：n元齐次线性方程组有非零解的充分必要是：它的系数矩阵经过初等行变换化成的阶梯形矩阵中，非零行的数目r<n。  

3、推论2：n元齐次线性方程组如果方程的数目s小于未知量的数目n，那么它一定有非零解。

### 1.3 数域

1、定义：复数集的一个子集K如果满足：  
（1） 0，1∈K；  
（2） a，b∈K→a±b，ab∈K，  
a，b∈K，且b≠0→a/b∈K    
那么，称K是一个数域。

2、有理数集Q，实数集R，复数集C都是数域；但整数集Z不是数域，因为Z对于除法不封闭。任何数域都含有有理数域，有理数域是最小的数域，复数域是最大的数域。

3、命题1：任一数域都包含有理数域。

## 2 行列式

### 2.1 n元排列

1、n个不同的自然数的一个全排列称为一个n元排列。  

2、顺序、逆序、逆序数：τ(abcd...)（读音：tao）、奇排列、偶排列、对换(a,b)

3、定理1：对换改变n元排列的奇偶性。

4、定理2：任一n元排列与顺序排列123……n可以经过一系类对换互变，且所做对换次数与这个n元排列有相同的奇偶性。

### 2.2 n阶行列式的定义

1、定义1：n阶行列式是n！项的代数和，其中每一项都是位于不同行、不同列的n个元素的乘积，把这n个元素以行指标为自然序号排好位置，当列指标构成的排列是偶排列时，该项带正号；是奇排列时，该项带负号。即：  
$$
\tag{1}
\begin{vmatrix}
   a_{11} & a_{12} & ... & a_{1n} \\
   a_{21} & a_{22} & ... & a_{2n} \\
   \vdots & \vdots & & \vdots \\
   a_{n1} & a_{n2} & ... & a_{nn}
\end{vmatrix}=
\sum_{j_1j_2...j_n}(-1)^{\tau(j_1j_2...j_n)} a_{1j_1}a_{2j_2}...a_{3j_3}
$$
其中，$j_1j_2...j_n$是n元排列， $\sum$表示对所有的n元排列求和。(1)式称为n阶行列式的<strong>完全展开式</strong>。

令
$$
A=\tag{2}
\begin{bmatrix}
   a_{11} & a_{12} & ... & a_{1n} \\
   a_{21} & a_{22} & ... & a_{2n} \\
   \vdots & \vdots & & \vdots \\
   a_{n1} & a_{n2} & ... & a_{nn}
\end{bmatrix}
$$
则n阶行列式(1)也称为n级矩阵A的行列式，简记作|A|或者det A。

2、命题1：n阶上三角行列式的值等于它的主对角线上n个元素的乘积。

### 2.3 行列式的性质

1、性质1：行列互换，行列式的值不变。推论：行列式的行与列的<strong>地位是对称的</strong>。因此，行列式有关行的性质，对于列也同样成立。

2、性质2：行列式一行的公因子可以提出去。推论：如果行列式中有一行的元素全为0，那么行列式的值为0。
$$
\tag{1}
\begin{vmatrix}
   a_{11} & a_{12} & ... & a_{1n} \\
   \vdots & \vdots & &\vdots \\
   ka_{i1} & ka_{i2} & ... & ka_{in} \\
   \vdots & \vdots & & \vdots \\
   a_{n1} & a_{n2} & ... & a_{nn}
\end{vmatrix}=
k\begin{vmatrix}
   a_{11} & a_{12} & ... & a_{1n} \\
   \vdots & \vdots & &\vdots \\
   a_{i1} & a_{i2} & ... & a_{in} \\
   \vdots & \vdots & & \vdots \\
   a_{n1} & a_{n2} & ... & a_{nn}
\end{vmatrix}
$$


3、性质3：行列式中若是有某一行是两组数的和，则此行列式等于两个行列式的和，这两个行列式的这一行分别是第一组数和第二组数，而其余各行与原来行列式的相应各行相同。即：
$$
\begin{vmatrix}
   a_{11} & a_{12} & ... & a_{1n} \\
   \vdots & \vdots & &\vdots \\
   b_1+c_1 & b_2+c_2& ... & b_n+c_n \\
   \vdots & \vdots & & \vdots \\
   a_{n1} & a_{n2} & ... & a_{nn}
\end{vmatrix}(第i行)=
\begin{vmatrix}
   a_{11} & a_{12} & ... & a_{1n} \\
   \vdots & \vdots & &\vdots \\
   b_1 & b_2 & ... & b_n \\
   \vdots & \vdots & & \vdots \\
   a_{n1} & a_{n2} & ... & a_{nn}
\end{vmatrix}+
\begin{vmatrix}
   a_{11} & a_{12} & ... & a_{1n} \\
   \vdots & \vdots & &\vdots \\
   c_1 & c_2 & ... & c_n \\
   \vdots & \vdots & & \vdots \\
   a_{n1} & a_{n2} & ... & a_{nn}
\end{vmatrix} \tag{2}
$$
4、性质4：两行互换，行列式反号。

5、性质5：两行相同，行列式的值为0。

6、性质6：两行成比例，行列式的值为0。

7、性质7：把一行的倍数加到另一行上，行列式的值不变。

```mermaid
graph TD
 00[行列式定义]--> 01["性质1：行列互换<br />，行列式的值不变"]
 00 --> 03["性质3：行列式中若是有某一行是两<br />组数的和，则此行列式等于两个行列<br />式的和，这两个行列式的这一行分别<br />是第一组数和第二组数，而其余各行<br />与原来行列式的相应各行相同。"]
 00 --> 02["性质2：行列式一行的<br />公因子可以提出去。"]
 00 --> 04["性质4：两行互换<br />，行列式反号。"]
 04 --> 05["性质5：两行相同<br />，行列式的值为0。"]
 02 --> 06["性质6：两行成比<br />例，行列式的值为0。"] 
 05 --> 06
 03 --> 07["性质7：把一行的倍数加到另一行上，行列式的值不变。"]
 06 --> 07
```

8、综上，如果$A \xrightarrow{初等行变换}B$，那么$|B|=l|A|$，其中$l$是个非零数。

### 2.4 行列式按一行（列）展开

1、定义1：n阶行列式$|A|$中，划去第$i$行和，第$j$列，剩下的元素按原来次序组成的$n-1$阶行列式称为矩阵A的$(i,j)$元的<strong>余子式</strong>，记作$M_{ij}$。令
$$
\tag{1}A_{ij}=(-1)^{i+j}M_{ij}
$$
称$A_{ij}$是A的$(i,j)$元的<strong>代数余子式</strong>。

2、定理1：n阶行列式$|A|$等于它的第$i$行元素与自己的代数余子式的乘积之和，即
$$
\tag{2}|A|=a_{i1}A_{i1}+a_{i2}A_{i2}+\dots+a_{im}A_{im}=\sum_{j=1}^na_{ij}A_{ij}
$$
其中$i\in\{1,2\dots n\}$，(2)式称为n阶行列式按第$i$行的展开式。

3、定理2：n阶行列式$|A|$等于它的第$j$列元素与自己的代数余子式的乘积之和，即
$$
|A|=a_{1j}A_{1j}+a_{2j}A_{2j}+\dots+a_{nj}A_{nj}=\sum_{l=1}^na_{lj}A_{lj} \tag{3}
$$
4、定理3：n阶行列式$|A|$的第$i$行元素与第$k$行$(k\neq i)$的相应元素的代数余子式的乘积之和等于0，即
$$
a_{i1}A_{k1}+a_{i2}A_{k2}+\dots +a_{in}A_{kn}=0,当\space k \neq i \tag{4}
$$


5、定理4：n阶行列式$|A|$的第$j$列元素与第$l$列$(l\neq j)$的相应元素的代数余子式的乘积之和等于0，即
$$
a_{1j}A_{1l}+a_{2j}A_{2l}+\dots +a_{nj}A_{nl}=0,当\space l \neq j \tag{5}
$$
6、小结
$$
\sum_{j=1}^na_{ij}A_{kj}=\begin{cases}
   |A|, & 当k=i， \\
   0, & 当k \neq i;
\end{cases}\tag{6}
$$

$$
\sum_{i=1}^na_{ij}A_{il}=\begin{cases}
   |A|, & 当l=j， \\
   0, & 当l \neq j.
\end{cases}\tag{7}
$$

7、<strong>范德蒙(Vandermonde)行列式</strong>
$$
\begin{vmatrix}
	1 & 1 & 1 & \dots & 1 \\
   a_1 & a_2 & a_3 & ... & a_n \\
   a_1^2 & a_2^2 & a_3^2 & ... & a_n^2 \\
   \vdots & \vdots & \vdots & & \vdots \\
   a_1^{n-2} & a_2^{n-2} & a_3^{n-2} & ... & a_n^{n-2} \\
   a_1^{n-1} & a_2^{n-1} & a_3^{n-1} & ... & a_n^{n-1} \\
\end{vmatrix}=
\prod_{1\leqslant j < i\leqslant n}(a_i-a_j) \tag{8}
$$

### 2.5 克莱姆(Cramer)法则

1、定理1：数域K上n个方程的n元线性方程组有唯一解的充分必要条件是它的系数行列式（即系数矩阵A的行列式$|A|$）不等于0。

推论1：数域K上n个方程的n元齐次线性方程组只有零解的充分必要条件是它的系数行列式不等于0。从而它有非零解的充分必要条件是它的系数行列式等于0。

2、定理2：n个方程的n元线性方程组(1)的系数行列式$|A|\neq 0$时，它的唯一解是
$$
(\frac {|B_1|} {|A|},\frac {|B_2|} {|A|},\dots,\frac {|B_n|} {|A|}). \tag{1}
$$

### 2.6 行列式按k行（列）展开

1、定义1：n阶行列式$|A|$中任意取定$k$行，$k$列$1 \leqslant k < n$，位于这些行和列的交叉处的$k^2$个元素按原来的排法组成的$k$阶行列式，称为$|A|$的一个<strong>k阶子式</strong>。

取定$|A|$的第$i_1,i_2,\dots,i_k$行$(i_1<i_2<\dots<i_k)$，第$j_1,j_2,\dots,j_k$列$(j_1<j_2<\dots<j_k)$，所得到的k阶子式记作
$$
A\begin{pmatrix}
  i_1,i_2,\dots,i_k \\
  j_1,j_2,\dots,j_k
\end{pmatrix} \tag{1}
$$
划去这个k阶子式所在的行和列，剩下的元素按原来的排法组成的$(n-k)$阶行列式，称为子式(1)的**余子式**，它前面乘以
$$
(-1)^{(i_1+i_2+\dots+i_k)+(j_1+j_2+\dots+j-k)},
$$
则称为子式(1)的**代数余子式**。令
$$
\begin{align}
\{i_1^`,i_2^`,\dots,i_{n-k}^`\}&=\{1,2,\dots,n\}\backslash\{i_1,i_2,\dots,i_k\},\\
\{j_1^`,j_2^`,\dots,j_{n-k}^`\}&=\{1,2,\dots,n\}\backslash\{j_1,j_2,\dots,j_k\},
\end{align}
$$
并且$i_1^`<i_2^`<\dots<i_{n-k}^`,j_1^`<j_2^`<\dots<j_{n-k}^`$，则子式(1)的余子式为
$$
A\begin{pmatrix}
  i_1^`,i_2^`,\dots,i_{n-k}^` \\
  j_1^`,j_2^`,\dots,j_{n-k}^`
\end{pmatrix} \tag{2}
$$
2、定理1：**拉普拉斯(Laplace)定理**（或行列式按k行展开定理），在n阶行列式$|A|$中，取定第$i_1,i_2,\dots,i_k$行$(i_1<i_2<\dots<i_k)$，则这k行元素形成的所有k阶子式与它们自己的代数余子式的乘积之和等于$|A|$，即
$$
|A|=\sum_{1\leqslant j_1<j_2<\dots<j_k}
A\begin{pmatrix}
  i_1,i_2,\dots,i_k \\
  j_1,j_2,\dots,j_k
\end{pmatrix}
(-1)^{(i_1+i_2+\dots+i_k)+(j_1+j_2+\dots+j-k)}
A\begin{pmatrix}
  i_1^`,i_2^`,\dots,i_{n-k}^` \\
  j_1^`,j_2^`,\dots,j_{n-k}^`
\end{pmatrix}. \tag{3}
$$
推论1：
$$
\begin{vmatrix}
	A & 0 \\
	C & B
\end{vmatrix}=|A|*|B|. \tag{4}
$$

## 3 线性方程组的解集的结构

### 3.1 n维向量空间$K^n$

1、定义1：数域K上所有n元有序数组组成的集合$K^{n}$,连同定义在它上面的加法运算和数量乘法运算，以及满足的8条运算法则一起，称为数域K上的一个**n维向量空间**。$K^{n}$的元素称为**n维向量**；设向量$\alpha =(a_1,a_2,\dots,a_n)$，称$a_i$是$\alpha$的第$i$个**分量**。

取定一个数域K，设n是任意给定的一个正整数。令
$$
K^n=\{(a_1,a_2,\dots,a_n)\space|\space a_i \in K,i=1,2,\dots,n\}.
$$
如果$a_1=b_1,a_2=b_2,\dots,a_n=b_n$，则称$K^ n$中两个元素$(a_1,a_2,\dots,a_n)$与$(b_1,b_2,\dots,b_n)$相等。

在$K^{n}$中规定加法运算如下：
$$
(a_1,a_2,\dots,a_n)+(b_1,b_2,\dots,b_n)\xlongequal{\text{def}}(a_1+b_1,a_2+b_2,\dots,a_n+b_n)
$$
在$K$的元素与$K^{n}$的元素之间规定数量乘法运算如下：
$$
k(a_1,a_2,\dots,a_n) \xlongequal{\text{def}} (ka_1,ka_2,\dots,ka_n)
$$
容易直接验证加法和数量乘法满足下述8条运算法则：对于$\alpha ,\beta ,\gamma \in K^n ;\space k,l \in K$  有

(1)$\alpha + \beta = \beta + \alpha$；

(2)$(\alpha +\beta)+\gamma=\alpha +(\beta +\gamma)$；

(3)把元素$(0,0,\dots,0)$记作**0**，它使得
$$
\bold 0+\alpha=\alpha+\bold 0=\alpha,
$$
称**0**是$K^n$的**零元素**；

(4)对于$\alpha=(a_1,a_2,\dots,a_n)\in K^n$，令
$$
-\alpha \xlongequal{\text{def}} (-a_1,-a_2,\dots,-a_n) \in K^n,
$$
有
$$
\alpha+(-\alpha)=(-\alpha)+\alpha=\bold 0,
$$
称$-\alpha$是$\alpha$的**负元素**；

(5)$1\alpha=\alpha$;

(6)$(kl)\alpha=k(l\alpha)$;

(7)$(k+l)\alpha=k\alpha+l\alpha$;

(8)$k(\alpha+\beta)=k\alpha+k\beta$.

2、补充：

(1)通常用小写字母$\alpha ,\beta ,\gamma$表示向量。

(2)在n维向量空间$K^n$中，可以定义减法运算如下：
$$
\alpha -\beta \xlongequal{\text{def}} \alpha +(-\beta).
$$
(3)在n维向量空间$K^n$中，容易直接验证下述4条性质：
$$
\begin{aligned}
0\alpha=\bold 0,&  \qquad \forall \alpha \in K^n; \\
(-1)\alpha=-\alpha,&  \qquad \forall \alpha \in K^n; \\
k\bold 0=\bold 0,&  \qquad \forall k \in K; \\
k\alpha=\bold 0 \implies & k=0 \, 或 \, \alpha=\bold 0
\end{aligned}
$$
(4)n元有序数组写成一行，称为**行向量**；写成一列，称为**列向量**。$K^n$既是n维行向量组成的向量空间，也是n维列向量组成的向量空间。

(5)在$K^n$中，给定向量组$\alpha_1,\alpha_2,\dots,\alpha_s$，对于$\beta \in K^n$，如果存在K中一组数$c_1,c_2,\dots,c_s$使得
$$
\beta=c_1\alpha_1+c_2\alpha_2+\dots+c_s\alpha_s,
$$
那么称$\beta$可以由$\alpha_1,\alpha_2,\dots,\alpha_s$**线性表出（示）**。$\beta$是向量组$\alpha_1,\alpha_2,\dots,\alpha_s$的一个**线性组合**，其中$c_1,c_2,\dots,c_s$称为**系数**。

3、定义2：$K^n$的一个非空子集U如果满足：
$$
\begin{aligned}
(1) \quad & \alpha,\gamma \in U \implies \alpha +\gamma \in U, \\
(2) \quad & \alpha \in U,k\in K \implies k\alpha \in U,
\end{aligned}
$$
那么称U是$K^n$的一个**线性子空间**，简称**子空间**。其中性质（1）称为U对于$K^n$的**加法封闭**；性质（2）称为U对于$K^n$的**数量乘法封闭**。

(1) {**0**}是$K^n$的一个子空间，称为**零子空间**。$K^n$本身也是$K^n$的一个子空间。

(2) 从而，$K^n$中，向量组$\alpha_1,\alpha_2,\dots,\alpha_s$的所有线性组合组成的集合W是$K^n$的一个子空间，称它为$\alpha_1,\alpha_2,\dots,\alpha_s$**生成（或张成）的子空间**，记作
$$
<\alpha_1,\alpha_2,\dots,\alpha_s>
$$
(3) 命题1：数域K上n元线性方程组$x_1\alpha_1+x_2\alpha_2+\dots+x_n\alpha_n=\beta$有解
$$
\begin{aligned}
\iff & \beta \, 可以由\, \alpha_1,\alpha_2,\dots,\alpha_n \,线性表出 \\
\iff & \beta \in <\alpha_1,\alpha_2,\dots,\alpha_n>
\end{aligned}
$$

### 3.2 线性相关与线性无关的向量组

1、定义1：$K^n$中向量组$\alpha_1,\alpha_2,\dots,\alpha_s(s\geqslant 1)$称为是**线性相关**的，如果有K中不全为0的数$k_1,k_2,\dots,k_s$，使得
$$
k_1\alpha_1+\dots+k_s\alpha_s=\bold 0
$$
2、定义2：$K^n$中向量组$\alpha_1,\alpha_2,\dots,\alpha_s(s\geqslant 1)$如果不是线性相关的，那么称为**线性无关**的。

3、从定义1和定义2显得：

（1）包含零向量的向量组一定线性相关$(k\bold 0+\alpha_2+\dots+0\alpha_s=\bold 0)$;

（2）单个向量$\alpha$线性相关当且仅当$\alpha=\bold 0(因为k\alpha=0,k\not=0 \iff\alpha=\bold 0)$;

从而单个向量$\alpha$线性无关当且仅当$\alpha \not= \bold 0$;

（3）$K^n$中，向量组
$$
\varepsilon_1=\begin{bmatrix} 1 \\0\\0\\ \vdots \\0\\0\end{bmatrix},
\varepsilon_2=\begin{bmatrix} 0 \\1\\0\\ \vdots \\0\\0\end{bmatrix},\dots,
\varepsilon_n=\begin{bmatrix} 0 \\0\\0\\ \vdots \\0\\1\end{bmatrix},
$$
是线性无关的。

4、向量组线性相关与线性无关区别：

（1）从线性组合看：
$$
\begin{aligned}
&向量组\alpha_1,\dots,\alpha_s(s\geqslant1)线性相关 \\
\iff&它们有系数不全为0的线性组合等于零向量；\\ \\
&向量组\alpha_1,\dots,\alpha_s(s\geqslant 1)线性无关 \\
\iff&它们只有系数全为0的线性组合才会等于零向量。
\end{aligned}
$$
（2）从线性表出看：
$$
\begin{aligned}
&向量组\alpha_1,\dots,\alpha_s(s\geqslant 2)线性相关 \\
\iff&其中至少有一个向量可以由其余向量线性表出；\\ \\
&向量组\alpha_1,\dots,\alpha_s(s\geqslant 2)线性无关 \\
\iff&其中每一个向量都不能由其余向量线性表出。
\end{aligned}
$$


（3）从齐次线性方程组看：
$$
\begin{aligned}
&列向量组\alpha_1,\dots,\alpha_s(s\geqslant 1)线性相关 \\
\iff&齐次线性方程组x_1\alpha_1+\dots+x_s\alpha_s=\bold 0有非零解；\\ \\
&列向量组\alpha_1,\dots,\alpha_s(s\geqslant 1)线性无关 \\
\iff&齐次线性方程组x_1\alpha_1+\dots+x_s\alpha_s=\bold 0只有零解。
\end{aligned}
$$


（4）从行列式看：
$$
\begin{aligned}
&n个n维列（行）向量\alpha_1,\dots,\alpha_n(s\geqslant 1)线性相关 \\
\iff&以\alpha_1,\dots,\alpha_n为列（行）向量组的矩阵的行列式等于零；\\ \\
&n个n维列（行）向量\alpha_1,\dots,\alpha_n(s\geqslant 1)线性无关 \\
\iff&以\alpha_1,\dots,\alpha_n为列（行）向量组的矩阵的行列式不等于零。
\end{aligned}
$$


（5）从向量组线性表出一个向量的方式看：
$$
\begin{aligned}
设向量\beta 可以由向量组\alpha_1,\dots,\alpha_s线性表出，则 \\
向量组\alpha_1,\dots,\alpha_s线性无关
\iff&表出方式唯一；\\ 
向量组\alpha_1,\dots,\alpha_s线性相关 
\iff&表出方式有无穷多种。
\end{aligned}
$$


（6）从向量组与它的部分组的关系看：
$$
\begin{aligned}
&如果向量组的一个部分组线性相关，那么整个向量组也线性相关。 \\
&如果向量组线性无关，那么它的任何一个部分组也线性无关。
\end{aligned}
$$


（7）从向量组与它的延伸组或缩短组的关系看：
$$
\begin{aligned}
&如果向量组线性无关，那么把每个向量添上m个分量（所添分量位置对于每个向量都一样）得到的延伸组也线性无关。 \\
&如果向量组线性相关，那么把每个向量去掉m个分量（去掉的分量位置对于每个向量都一样）得到的缩短组也线性相关。
\end{aligned}
$$
5、命题1：设向量组$\alpha_1,\dots,\alpha_s$线性无关，则向量$\beta$可以由$\alpha_1,\dots,\alpha_s$线性表出的充分必要条件是$\alpha_1,\dots,\alpha_s,\beta$线性相关。

推论1：设向量组$\alpha_1,\dots,\alpha_s$线性无关，则向量$\beta$不能由$\alpha_1,\dots,\alpha_s$线性表出的充分必要条件是$\alpha_1,\dots,\alpha_s,\beta$线性无关。

6、替换定理：设向量组$\alpha_1,\dots,\alpha_s$线性无关，$\beta=b_1\alpha_1,\dots,b_s\alpha_s$。如果$b_i\not=0$，那么用$\beta$替换$\alpha_i$后得到的向量组$\alpha_1,\dots,\alpha_{i-1},\beta,\alpha_{i+1},\dots,\alpha_s$也线性无关。

### 3.3 向量组的秩

1、定义1：向量组的一个部分组称为一个**极大线性无关组**，如果这个部分组本身是线性无关的，但是从这个向量组的其余向量（如果还有的话）中任取一个添进去，得到的新的部分组都线性相关。

2、定义2：如果向量组$\alpha_1,\dots,\alpha_s$的每一个向量都可以由向量组$\beta_1,\dots,\beta_r$线性表出，那么称向量组$\alpha_1,\dots,\alpha_s$可以由向量组$\beta_1,\dots,\beta_r$线性表出。如果向量组$\alpha_1,\dots,\alpha_s$与向量组$\beta_1,\dots,\beta_r$可以相互线性表出，那么称向量组$\alpha_1,\dots,\alpha_s$与向量组$\beta_1,\dots,\beta_r$**等价**，记作
$$
\{\alpha_1,\dots,\alpha_s\}\cong\{\beta_1,\dots,\beta_r\}
$$
向量组的等价是向量组之间的一种关系。可以证明其具有以下三种性质：
$$
\begin{aligned}
&(1)反身性。即任何一个向量组都与自身等价； \\
&(2)对称性。即如果\alpha_1,\dots,\alpha_s与\beta_1,\dots,\beta_r 等价，那么\beta_1,\dots,\beta_r与\alpha_1,\dots,\alpha_s等价； \\
&(3)传递性。即如果 \\
&\qquad \{\alpha_1,\dots,\alpha_s\}\cong\{\beta_1,\dots,\beta_r\},\{\beta_1,\dots,\beta_r\}\cong\{\gamma_1,\dots,\gamma_t\}， \\
&那么\qquad \qquad \qquad \{\alpha_1,\dots,\alpha_s\}\cong\{\gamma_1,\dots,\gamma_t\}。
\end{aligned}
$$
3、命题1：向量组与它的极大线性无关组等价。

推论1：向量组的任意两个极大线性无关组等价。

推论2：$\beta$可以由向量组$\alpha_1,\dots,\alpha_s$线性表出当且仅当$\beta$可以由$\alpha_1,\dots,\alpha_s$的一个极大线性无关组线性表出。

4、引理1：设向量组$\beta_1,\dots,\beta_r$可以由向量组$\alpha_1,\dots,\alpha_s$线性表出，如果$r>s$，那么$\beta_1,\dots,\beta_r$线性相关。

推论3：设向量组$\beta_1,\dots,\beta_r$可以由向量组$\alpha_1,\dots,\alpha_s$线性表出，如果$\beta_1,\dots,\beta_r$线性无关，那么$r\leqslant s$。

推论4：等价的线性无关的向量组所含向量的个数相等。

推论5：向量组的任意两个极大线性无关组所含向量的个数相等。

5、定义3：向量组的极大线性无关组所含向量的个数称为这个**向量组的秩**。

全由零向量组成的向量组的秩规定为0。

向量组$\alpha_1,\dots,\alpha_s$的秩记作$rank\{\alpha_1,\dots,\alpha_s\}$。

6、命题2：向量组$\alpha_1,\dots,\alpha_s$线性无关的充分必要条件是它的秩等于它所含向量的个数。

7、命题3：如果向量组（1）可以由向量组（2）线性表出，那么：（1）的秩$\leqslant$（2）的秩

8、命题4：等价的向量组有相等的秩。（注意：秩相等的向量组不一定等价）

### 3.4 子空间的基与维数

1、定义1：设U是$K^n$的一个子空间，如果$\alpha_1,\dots,\alpha_r \in U$,并且满足下述两个条件：
$$
\begin{aligned}
&(1)\alpha_1,\dots,\alpha_r线性无关，\\
&(2)U中每一个向量都可以由\alpha_1,\dots,\alpha_r线性表出，
\end{aligned}
$$
那么称$\alpha_1,\dots,\alpha_r$是U的一个**基**。

显然，$\varepsilon_1,\dots,\varepsilon_n$是$K^n$的一个基，称它为$K^n$的**标准基**。

2、定理1：$K^n$的任一非零子空间U都有一个基。

3、定理2：$K^n$的非零子空间U的任意两个基所含的向量的个数相等。

4、定义2：$K^n$的非零子空间U的一个基所含向量的个数称为U的维数，记作$dim_K\, U$，或者$dim \, U$。

零子空间的维数规定为0。

因为$dim \, K^n=n$，所以称$K^n$为n维向量空间。

对于$\alpha=a_1\alpha_1+\dots+a_r\alpha_r$，把有序数组$(a_1,\dots,a_r )$称为$\alpha$在基$\alpha_1,\dots,\alpha_r$下的**坐标**。

5、命题1：设$dim \, U=r$，则U中任意r+1个向量都线性相关。

6、命题2：设$dim \, U=r$，则U中任意r个线性无关的向量都是U的一个基。

7、命题3：设$dim \, U=r$，设$\alpha_1,\dots,\alpha_r \in U$。如果U中每一个向量都可以由$\alpha_1,\dots,\alpha_r $线性表出，那么$\alpha_1,\dots,\alpha_r $是U的一个基。

8、命题4：设U和W都是$K^n$的非零子空间，如果$U\subseteq W$，那么$dim \, U \leqslant dim \, W$。

9、命题5：设U和W是$K^n$的两个非零子空间，且$U\subseteq W$，如果$dim \, U = dim \, W$，那么$U= W$。

10、定理3：向量组$\alpha_1,\dots,\alpha_s$的一个极大线性无关组是这个向量组生成的子空间$<\alpha_1,\dots,\alpha_s>$的一个基，从而
$$
dim<\alpha_1,\dots,\alpha_s>=rank\{\alpha_1,\dots,\alpha_s\}.
$$

### 3.5 矩阵的秩

1、定理1：阶梯型矩阵J的行秩与列秩相等，它们都等于J的非零行的个数；并且J的主元所在的列构成列向量的一个极大线性无关组。

2、定理2：矩阵的初等行变换不改变矩阵的行秩。

3、定理3：矩阵的初等行变换不改变矩阵的列向量组的线性相关性，从而不改变矩阵的列秩。

4、定理4：任一矩阵A的行秩等于它的列秩。

5、定义1：矩阵A的行秩与列秩统称为A的**秩**，记作$rank (A)$。

6、推论1：设矩阵A经过初等行变换化成阶梯型矩阵J，则A的秩等于J的非零行个数。设J的主元所在的列是第$j_1,j_2,\dots,j_r$列，则A的第$j_1,j_2,\dots,j_r$列构成A的列向量组的一个极大线性无关组。

7、推论2：矩阵的初等列变换不改变矩阵的秩。

8、定理5：任一非零矩阵的秩等于它的不为零的子式的最高阶数。

9、推论3：设$s\times n$矩阵A的秩为r，则A的不等于零的r阶子式所在的列（行）构成A的列（行）向量组的一个极大线性无关组。

10、推论4：n级矩阵A满秩的充分必要条件是$|A|\not=0$。

### 3.6 线性方程组有解的充分必要条件

1、定理1（线性方程组有解判别定理）：数域K上线性方程组
$$
x_1\alpha_1+\dots+x_n\alpha_n=\beta \tag{1}
$$
有解的充分必要条件是：它的系数矩阵与增广矩阵的秩相等。

2、定理2：数域K上n元线性方程组（1）有解时，如果它的系数矩阵等于n，那么方程组（1）有唯一解；如果A的秩小于n，那么方程组（1）有无穷多个解。

推论1：齐次线性方程组有非零解的充分必要条件是：它的系数矩阵的秩小于未知量的个数。

### 3.7 齐次线性方程组的解集的结构

数域K上n元齐次线性方程组
$$
x_1\alpha_1+\dots+x_n\alpha_n=\bold 0\tag{1}
$$
的一个解是$K^n$中一个向量，称它为齐次线性方程组（1）的一个**解向量**。齐次线性方程组（1）的解集W是$K^n$的一个非空子集。

性质1：若$\gamma,\delta \in W$，则$\gamma+\delta \in W.$

性质2：$若\gamma \in W,k \in K,则k\gamma \in W.$

由上述得，齐次线性方程组（1）的解集W是$K^n$的一个子空间，称它为方程组（1）的**解空间**。如果方程组（1）的系数矩阵A的秩等于n，那么$W=\{\bold 0 \}$。如果$rank(A)<n$，那么W是非零子空间。从而W有基。把解空间W的一个基称为齐次线性方程组（1）的一个**基础解系**，即：

定义1：齐次线性方程组（1）有非零解时，如果它的有限多个解$\eta_1,\eta_2,\dots,\eta_t$满足：
$$
\begin{aligned}
&(1)\eta_1,\eta_2,\dots,\eta_t 线性无关；\\
&(2)齐次线性方程组（1）的每一个解都可以由\eta_1,\eta_2,\dots,\eta_t 线性表出，
\end{aligned}
$$
那么称$\eta_1,\eta_2,\dots,\eta_t$是齐次线性方程组（1）的一个**基础解系**。其解集W表示为：
$$
W=\{k_1\eta_1+k_2\eta_2+\dots+k_t\eta_t \,|\,k_i \in K,i=1,2,\dots,t\}.
$$
通常也说齐次线性方程组（1）的全部解是：
$$
k_1\eta_1+k_2\eta_2+\dots+k_t\eta_t \, ,\,k_1,k_2,\dots,k_i \in K
$$
定理1：数域K上n元齐次线性方程组的解空间W的维数为
$$
dim \, W=n-rank(A),\tag{2}
$$
其中A是方程组的系数矩阵。从而当齐次线性方程组（1）有非零解时，它的每个基础解系所含解向量的个数都等于$n-rank(A)$。

### 3.8 非齐次线性方程组的解集的结构

对于数域K上n元非齐次线性方程组
$$
x_1\alpha_1+\dots+x_n\alpha_n=\beta \tag{1}
$$
设其解集为U。为此考虑相应的齐次线性方程组
$$
x_1\alpha_1+\dots+x_n\alpha_n=\bold 0\tag{2}
$$
称它为非齐次线性方程组（1）的**导出组**。导出组的解空间用W表示。

性质1：若$\gamma,\delta \in U$，则$\gamma-\delta \in W.$

性质2：$若\gamma \in U,\eta \in W,则\gamma+\eta \in U.$

定理1：如果数域K上n元非齐次线性方程组（1）有解，那么它的解集U为
$$
U=\{\gamma_0+\eta \, | \, \eta \in W\}, \tag{3}
$$
其中$\gamma_0$是非齐次线性方程组（1）的一个解（称$\gamma_0$是**特解**），W是方程组（1）的导出组的解空间。

我们把集合$\{\gamma_0+\eta \, | \, \eta \in W\}$记作$\gamma_0+W$。称它是一个W型的**线性流形**（或子空间W的一个**陪集**），把$dim\,W$称为线性流形$\gamma_0+W$的维数。

注：U不是子空间，因为U对于加法和数乘都不封闭。

推论1：如果n元非齐次线性方程组（1）有解，那么它的解唯一的充分必要条件是：它的导出组（2）只有零解。

## 4 矩阵的运算

### 4.1 矩阵的运算



1、数域K上两个矩阵称为**相等**，如果它们的行数相等，列数也相等，并且它们的所有元素对应相等。

2、定义1：设$A=(a_{ij}),B=(b_{ij})$都是数域K上$s \times n$矩阵，令
$$
C=(a_{ij}+b_{ij})_{s \times n},
$$
则称矩阵C是矩阵A与B的和，记作$C=A+B$。

3、定义2：设$A=(a_{ij})$是数域K上$s \times n$矩阵，$k\in K$，令
$$
M=(ka_{ij})_{s \times n},
$$
则称矩阵M是k与矩阵A的**数量乘积**，记作$M=kA$。

4、设$A=(a_{ij})$，矩阵$(-a_{ij})$称为A的负矩阵，记作—A。容易验证，矩阵的加法与数量乘法运算满足类似于n维向量的加法与数量乘法所满足的8条运算法则。并可由负矩阵概念定义矩阵减法运算。

5、定义3：设$A=(a_{ij})_{s \times n}$，$B=(b_{ij})_{n \times m}$，令
$$
C=(c_{ij})_{s \times m},
$$
其中
$$
c_{ij}=a_{i1}b_{1j}+a_{i2}b_{2j}+\dots+a_{in}b_{nj}=\sum_{k=1}^n a_{ik}b_{kj}\, ,\,
i=1,2,\dots,s;j=1,2,\dots,m.
$$
则称矩阵C为矩阵A与矩阵B的乘积，记作$C=AB$。

注：

（1）只有左矩阵的列数与右矩阵的行数相同的两个矩阵才能相乘；

（2）乘积矩阵的$(i,j)$元等于左矩阵的第$i$行与右矩阵的第$j$列的对应元素的乘积之和；

（3）乘积矩阵的行数等于左矩阵的行数，乘积矩阵的列数等于右矩阵的列数。

6、对于$AB=0$，若$B\not=0$，则称A是一个**左零因子**，若$A\not=0$，则称B是是一个**右零因子**，左零因子和右零因子统称为**零因子**。显然，零矩阵是零因子，称为**平凡的零因子**。

7、矩阵的乘法适合**结合律**和**左右分配律**。另与数量乘法一起满足：$k(AB)=(kA)B=A(kB)$。

8、主对角线上元素都是1，其余元素为0的n级矩阵称为n级**单位矩阵**，记作$I_n$,或简记$I$。$kI$称为**数量矩阵**。

9、若$AB=BA$，则称A与B**可交换**。数量矩阵与任一同级矩阵可交换。

10、由于矩阵的乘法适合结合律，因此可定义n级矩阵A的非负整数次幂：
$$
\begin{aligned}
&A^m\xlongequal{\text{def}}A\cdot A\cdot \ldots\cdot A,\,m\in Z^+;\\
&A^0\xlongequal{\text{def}}I.
\end{aligned}
$$
容易看出，对于任意自然数$k,l$有：
$$
A^kA^l=A^{k+l},\,(A^k)^l=A^{kl}.
$$
注：由于矩阵乘法不满足交换律，故一般来说，$(AB)^k\not=A^kB^k$。

11、对于矩阵转置有：
$$
\begin{aligned}
(1)\qquad&(A+B)'=A'+B';\\
(2)\qquad&(kA)'=kA';\\
(3)\qquad&(AB)'=B'A'.
\end{aligned}
$$

### 4.2 特殊矩阵

1、对角矩阵

定义1：主对角线以外的元素全为0的方阵称为**对角矩阵**，简记作：$diag\{d_1,d_2,\dots,d_n\}$。

命题1：用一个对角矩阵左（右）乘一个矩阵A，就相当于用对角矩阵的主对角元分别去乘A的相应的行（列）。

2、基本矩阵

定义2：只有一个元素是1，其余元素全为0的矩阵称为**基本矩阵**。$(i,j)$元为1的基本矩阵记作$E_{ij}$。故：
$$
A=(a_{ij})_{s \times n}=\begin{bmatrix}
	a_{11} & a_{12} & ... & a_{1n} \\
   a_{21} & a_{22} & ... & a_{2n} \\
   \vdots & \vdots & & \vdots \\
   a_{s1} & a_{s2} & ... & a_{sn}
\end{bmatrix}=a_{11}E_{11}+a_{12}E_{12}+\dots+a_{sn}E_{sn}=\sum_{i=1}^s\sum_{j=1}^n a_{ij}E_{ij}.
$$


命题2：用$E_{ij}$左乘一个矩阵A，就相当于把A的第j行搬到第i行的位置，而乘积矩阵的其余行全为零行；用$E_{ij}$右乘一个矩阵A，就相当于把A的第j列搬到第i列的位置，而乘积矩阵的其余列全为零列。故：
$$
\begin{aligned}
&E_{ij}E_{kl}= \begin{cases}
   E_{il}&当k=j; \\
   0&当k\not=j.
\end{cases} \\
&E_{ij}AE_{kl}=a_{jk}E_{il}.
\end{aligned}
$$
3、上（下）三角矩阵

定义3：主对角线下（上）方元素全为0的方阵称为上（下）三角矩阵。

A为上三角矩阵的充分必要条件：
$$
a_{ij}=0,当i>j.\, A=\sum_{i=1}^n\sum_{j=1}^n a_{ij}E_{ij}.
$$
命题3：两个n级上三角矩阵A与B的乘积仍为上三角矩阵，并且AB的主对角线元素等于A与B的相应主对角元的乘积。两个n级下三角矩阵A与B的乘积仍为下三角矩阵，并且AB的主对角线元素等于A与B的相应主对角元的乘积。

4、初等矩阵

定义4：由单位矩阵经过一次初等行（列）变换得到的矩阵称为**初等矩阵**。容易得出，初等矩阵只有下面三种类型：

$$
\begin{aligned}
&I\xrightarrow{(j)+(i)\cdot k}P(j,i(k)),\\
&I\xrightarrow{(i,j)}P(i,j),\\
&I\xrightarrow{(i)\cdot c}P(i(c)),\, c\not=0;
\end{aligned}
$$
设A是一个$s \times n$矩阵，它的行向量组是$\gamma_1,\gamma_2,\dots,\gamma_s$；列向量组是$\alpha_1,\alpha_2,\dots,\alpha_n$。则
$$
\begin{aligned}
&P(j,i(k))A=\begin{bmatrix}
1   &      &      &      &  &      &  \\
    &\ddots&      &      &  &      &  \\
    &      & 1    &      &  &      &  \\
    &      &\vdots&\ddots&  &      &  \\
    &      &   k  &\dots &1 &      &  \\
    &      &      &      &  &\ddots&  \\
    &      &      &      &  &      & 1
\end{bmatrix}
\begin{bmatrix}
\gamma_1 \\ \gamma_2 \\ \vdots \\ \gamma_s
\end{bmatrix}=
\begin{bmatrix}
\gamma_1 \\ \vdots \\ \gamma_i \\ \vdots \\ k\gamma_i+\gamma_j \\ \vdots \\ \gamma_s
\end{bmatrix} ,\\
&AP(j,i(k))=(\alpha_1,\alpha_2,\dots,\alpha_n)\begin{bmatrix}
1   &      &      &      &  &      &  \\
    &\ddots&      &      &  &      &  \\
    &      & 1    &      &  &      &  \\
    &      &\vdots&\ddots&  &      &  \\
    &      &   k  &\dots &1 &      &  \\
    &      &      &      &  &\ddots&  \\
    &      &      &      &  &      & 1
\end{bmatrix}=(\alpha_1,\dots,\alpha_i+k\alpha_j,\dots,\alpha_j,\dots,\alpha_n)
\end{aligned}
$$
由上诉看出：
$$
\begin{aligned}
&用P(j,i(k))左乘A，就相当于把A的第i行的k倍加到第j行上，其余行不变；\\
&用P(j,i(k))右乘A，就相当于把A的第j列的k倍加到第i列上，其余列不变；\\
&用P(i,j)左（右）乘A，就相当于把A的第i行（列）与第j行（列）互换，其余行（列）不变；\\
&用P(i(c))(c\not=0)左（右）乘A，就相当于用c乘A的第i行（列），其余行（列）不变。
\end{aligned}
$$
定理1：用初等矩阵左（右）乘一个矩阵A，就相当于A作了一次相应的初等行（列）变换。

5、对称矩阵

定义5：一个矩阵A如果满足$A'=A$，那么称A是**对称矩阵**。

命题4：设A、B都是数域K上的n级对称矩阵，则$A+B，kA(k\in K)$都是对称矩阵。

命题5：设A、B都是数域K上的n级对称矩阵，则AB为对称矩阵的充分必要条件是A与B可交换。

6、斜对称矩阵

定义6：一个矩阵A如果满足$A'=-A$，那么称A是**斜对称矩阵**。

命题6：数域K上奇数级斜对称矩阵的行列式等于0。

### 4.3 矩阵乘积的秩与行列式

1、定理1：设$A=(a_{ij})_{s \times n},B=(b_{ij})_{n \times m}，则：rank(AB)\leqslant min\{rank(A),rank(B)\}.$

2、定理2：设$A=(a_{ij})_{n \times n},B=(b_{ij})_{n \times n}，则：|AB|=|A||B|.$

3、定理3（Binet-Cauchy公式）：$A=(a_{ij})_{s \times n},B=(b_{ij})_{n \times s}，$
$$
\begin{aligned}
&(1)如果s>n，那么|AB|=0；\\
&(2)如果s\leqslant n，那么|AB|等于A的所有s阶子式与B的相应s阶子式的乘积之和，即\\
&|AB|=\sum_{1\leqslant v_1<v_2<\dots<v_s\leqslant n} A\begin{pmatrix}
   1,2,\dots,s \\
   v_1,v_2,\dots,v_s
\end{pmatrix}\cdot B\begin{pmatrix}
  v_1,v_2,\dots,v_s \\
   1,2,\dots,s
\end{pmatrix}.
\end{aligned}
$$
4、命题1：设$A=(a_{ij})_{s \times n},B=(b_{ij})_{n \times s}，设正整数r\leqslant s$，
$$
\begin{aligned}
&(1)如果r>n，那么AB的所有r阶子式都等于0；\\
&(2)如果r\leqslant n，那么AB的任一r阶子式为\\
&AB\begin{pmatrix}
  i_1,i_2,\dots,i_r \\
   j_1,j_2,\dots,j_r
\end{pmatrix}=\sum_{1\leqslant v_1<v_2<\dots<v_r\leqslant n} A\begin{pmatrix}
   i_1,i_2,\dots,i_r \\
   v_1,v_2,\dots,v_r
\end{pmatrix}\cdot B\begin{pmatrix}
  v_1,v_2,\dots,v_r \\
   j_1,j_2,\dots,j_r
\end{pmatrix}.
\end{aligned}
$$
5、矩阵A的一个子式如果行指标与列指标相同，那么称它为A的一个**主子式**。

### 4.4 可逆矩阵

1、定义1：对于数域K上矩阵A，如果存在数域K上矩阵B，使得
$$
AB=BA=I \tag{1}
$$
那么称A是**可逆矩阵**（或**非奇异矩阵**）。

2、定义2：如果A是可逆矩阵，那么适合（1）式的矩阵B称为A的**逆矩阵**，记作$A^{-1}$。$A^{-1}$是唯一的。

3、定理1：数域K上n级矩阵A可逆的充分必要条件是$|A|\not=0$。当A可逆时，
$$
A^{-1}=\frac 1 {|A|} A^*. \tag{2}
$$
称$A^{*}$为A的**伴随矩阵**。满足$AA^{*}=A^{*}A=|A|I$。

数域K上n级矩阵A可逆的充分必要条件汇总：
$$
\begin{aligned}
&数域K上n级矩阵A可逆 \\
\iff&|A|\not=0\\
\iff&A为满秩矩阵\\
\iff&A的行（列）向量组线性无关 \\
\iff&A的行（列）向量组为K^{n}的一个基\\
\iff&A的行（列）空间等于K^{n}\\
\iff&A可以表示成一些初等矩阵的乘积。
\end{aligned}
$$
命题1：设A与B都是数域K上的n级矩阵，如果$AB=I$，那么A与B都是可逆矩阵，并且$A^{-1}=B,B^{-1}=A$。

4、可逆矩阵的性质：
$$
\begin{aligned}
&性质1：单位矩阵I可逆，且I^{-1}=I。\\
&性质2：如果A可逆，那么A^{-1}也可逆，且(A^{-1})^{-1}=A。\\
&性质3：如果n级矩阵A、B都可逆，那么AB也可逆，并且(AB)^{-1}=B^{-1}A^{-1}。推广：(A_1A_2\dots A_s)^{-1}=A_s^{-1}\dots A_2^{-1}A_1^{-1}。\\
&性质4：如果A可逆，那么A'也可逆，并且(A')^{-1}=(A^{-1})'。\\
&性质5：可逆矩阵经过初等行变换化成的简化行阶梯形矩阵一定是单位矩阵。\\
&性质6：矩阵A可逆的充分必要条件是它可以表示成一些初等矩阵的乘积。\\
&性质7：用一个可逆矩阵左（右）乘一个矩阵A，不改变A的秩。
\end{aligned}
$$


5、**初等变换法**求逆矩阵：
$$
(A,I)\xrightarrow{\text{初等行变换}}(I,A^{-1})
$$

### 4.5 矩阵的分块

1、对于分块矩阵$A=\begin{bmatrix}A_1&A_2\\A_3&A_4 \end{bmatrix},A'=\begin{bmatrix}A_1'&A_3'\\A_2'&A_4' \end{bmatrix}$。

2、分块矩阵相乘需满足下列条件：
$$
\begin{aligned}
&(1)左矩阵的列组数等于右矩阵的行组数；\\
&(2)左矩阵每个列组所含列数等于右矩阵相应行组所含行数。
\end{aligned}
$$
3、命题1：$设A是s \times n矩阵，B是n \times m矩阵，B的列向量组为\beta_1,\beta_2,\dots,\beta_m。则$
$$
AB=A(\beta_1,\beta_2,\dots,\beta_m)=(A\beta_1,A\beta_2,\dots,A\beta_m).
$$
推论1：$设A_{s \times n}\not=0,B_{n \times m}的列向量组是\beta_1,\beta_2,\dots,\beta_m。则$
$$
AB=\bold 0\iff\beta_1,\beta_2,\dots,\beta_m 都是齐次线性方程组AX=\bold 0的解。
$$
推论2：$设A_{s \times n}\not=0,B_{n \times m}的列向量组是\beta_1,\beta_2,\dots,\beta_m;C_{s \times m}的列向量组是\delta_1,\delta_2,\dots,\delta_m。则$
$$
AB=C\iff\beta_i是线性方程组AX=\delta_i的一个解，i=1,2,\dots,m.
$$
4、分块矩阵的初等行变换：
$$
\begin{aligned}
&(1)把一个块行的左P倍（P是矩阵）加到另一个块行上，如\\
&\qquad \begin{bmatrix}A_1&A_2\\A_3&A_4 \end{bmatrix}\xrightarrow{(2)+P\cdot (1)}
\begin{bmatrix}A_1&A_2\\PA_1+A_3&PA_2+A_4 \end{bmatrix};\\
&(2)互换两个块行的位置；\\
&(3)用一个可逆矩阵左乘某一块行（为的是可以把所得到的分块矩阵变回原来的分块矩阵）。
\end{aligned}
$$
类似的有分块矩阵的初等列变换。

把单位矩阵分块，并经过一次分块矩阵的初等行（列）变换得到的矩阵称为**分块初等矩阵**。

5、分块对角矩阵：$diag\{A_1,A_2,\dots,A_s\},其中A_i是方阵,i=1,2,\dots,s.$

6、**分块上（下）三角矩阵**：主对角线上子矩阵都是方阵，而位于主对角线上（下）方的所有矩阵都为0。

性质：$\begin{vmatrix} A&0\\C&B\end{vmatrix}=|A||B|.$

7、命题2：$设A、B分别是s \times n、n \times s矩阵，则$
$$
\begin{aligned}
&(1)\begin{vmatrix} I_n&B\\ A&I_s\end{vmatrix}=|I_s-AB|;\\
&(2)\begin{vmatrix} I_n&B\\ A&I_s\end{vmatrix}=|I_n-BA|;\\
&(3)|I_s-AB|=|I_n-BA|.
\end{aligned}
$$
8、命题3：$设A=\begin{bmatrix}A_1&A_3\\0&A_2 \end{bmatrix}，其中A_1，A_2都是方阵。则A可逆当且仅当A_1，A_2都可逆，此时$
$$
A^{-1}=\begin{bmatrix}A_1^{-1}&-A_1^{-1}A_3A_2^{-1}\\0&A_2^{-1} \end{bmatrix}.
$$

### 4.6 正交矩阵$\cdot$欧几里得空间$R^n$

1、定义1：实数域上的n级矩阵A如果满足：$AA'=I$，那么称A是正交矩阵。

命题1：实数域上的n级矩阵A是正交矩阵
$$
\begin{aligned}
&\iff AA'=I\\
&\iff A可逆，且A^{-1}=A'\\
&\iff A'A=I
\end{aligned}
$$
正交矩阵具有下列性质：
$$
\begin{aligned}
&(1)I是正交矩阵；\\
&(2)若A和B是正交矩阵，则AB也是正交矩阵；\\
&(3)若A是正交矩阵，则A^{-1}（即A'）也是正交矩阵；\\
&(4)若A是正交矩阵，则|A|=1或-1。
\end{aligned}
$$
命题2：设实数域上n级矩阵A的行向量组为$\gamma_1,\dots,\gamma_n$；列向量组为$\alpha_1,\dots,\alpha_n$。则
$$
\begin{aligned}
&(1)A为正交矩阵当且仅当A的行向量组满足：\gamma_i\gamma_j'=\begin{cases}1,\qquad 当i=j,\\0,\qquad 当i\not=j;\end{cases}\\
&(1)A为正交矩阵当且仅当A的列向量组满足：\alpha_i'\alpha_j=\begin{cases}1,\qquad 当i=j,\\0,\qquad 当i\not=j.\end{cases}
\end{aligned}
$$
引用Kronecker记号$\delta_{ij},\delta_{ij}=\begin{cases}1,\qquad 当i=j,\\0,\qquad 当i\not=j.\end{cases}$。故命题2可简记为：
$$
\begin{aligned}
&(1)\gamma_i\gamma_j'=\delta_{ij},1\leqslant i,j\leqslant n; \\
&(2)\alpha_i'\alpha_j=\delta_{ij},1\leqslant i,j\leqslant n;
\end{aligned}
$$


2、定义2：$在R^n中，任给\alpha=(a_1,a_2,\dots,a_n),\beta=(b_1,b_2,\dots,b_n)，规定$
$$
(\alpha,\beta)\xlongequal{\text{def}}a_1b_1+a_2b_2+\dots+a_nb_n,\tag{1}
$$
这个二元实值函数$(\alpha,\beta)称为R^n$的一个**内积**（通常也称为**标准内积**）。（1）式可写为$(\alpha,\beta)=\alpha\beta'$.

可验证$R^n$的标准内积具有以下性质：
$$
\begin{aligned}
&(1)(\alpha,\beta)=(\beta,\alpha)，对称性\\
&(2)(\alpha+\gamma,\beta)=(\alpha,\beta)+(\gamma,\beta)，线性性1\\
&(3)(k\alpha,\beta)=k(\alpha,\beta)，线性性2\\
&(4)(\alpha,\alpha)\geqslant 0，等号成立当且仅当\alpha=\bold 0。（正定性）
\end{aligned}
$$
定义了内积之后，n维向量空间$R^n$就被称为一个**欧几里得空间**。

在欧几里得空间$R^n$中规定向量$\alpha 的长度：|\alpha|\xlongequal{\text{def}}\sqrt{(\alpha,\alpha)}.$

长度为1的向量称为单位向量，把非零向量$\alpha$乘以$\frac 1 {|\alpha|}$称为把**$\alpha$单位化**。

如果$(\alpha,\beta)=0$，那么称$\alpha与\beta$是**正交**的，记作$\alpha \bot \beta$。非零向量组成的向量组如果向量两两正交，则称为**正交向量组**。类似可定义**正交单位向量组**。

命题3：欧几里得空间$R^n$中，正交向量组一定是线性无关的。

根据命题3得，欧几里得空间$R^n$ 中，n个向量组成的正交向量组一定是$R^n$的一个基，称它为**正交基**。n个单位向量组成的向量组称为**标准正交基**。

命题4：实数域上n级矩阵A是正交矩阵的充分必要条件为：A的行（列）向量组是欧几里得空间$R^n$的一个标准正交基。

3、定理1：$设\alpha_1,\dots,\alpha_s是欧几里得空间R^n中一个线性无关的向量组，令$
$$
\begin{aligned}
&\beta_1=\alpha_1\\
&\beta_2=\alpha_2-\frac {(\alpha_2,\beta_1)} {(\beta_1,\beta_1)} \beta_1,\\
&\dots\\
&\beta_s=\alpha_s-\sum_{j=1}^{s-1} \frac {(\alpha_s,\beta_j)} {(\beta_j,\beta_j)} \beta_j,
\end{aligned}\tag{2}
$$
$则\beta_1,\beta_2,\dots,\beta_s是正交向量组，并且\beta_1,\beta_2,\dots,\beta_s与\alpha_1,\dots,\alpha_s等价。$

定理1称为**施密特（Schmidt）正交化过程**。只要再进行单位化，就能得到正交单位向量组，即$R^n$的标准正交基。

### 4.7 从$K^n到K^s$的线性映射

1、定义1：设$S和S'$是两个集合，如果存在一个对应法则$f$，使得集合$S$中每一个元素a，都有集合$S'$中唯一确定的元素b与之对应，那么称$f$是集合$S$到$S'$的一个**映射**，记作
$$
\begin{aligned}
f:&S\rightarrow S'\\&a\mapsto b,
\end{aligned}
$$
其中，b称为a在$f$下的**象**，a称为b在$f$下的**一个原象**。b在$f$下的**原象集**记作$f^{-1}(b)。$a在$f$下的象用符号$f(a)$或$fa$表示，于是映射$f$也可以记成
$$
f(a)=b,a\in S
$$
2、设$f$是集合S到集合S'的一个映射，则把S叫做映射$f$的**定义域**，把S'叫做$f$的**陪域**。S的所有元素在$f$下的象组成的集合叫做$f$的**值域**或**$f$的象**，记作$f(S)$或Im$f$。即
$$
f(S)=\text{Im}f\xlongequal{\text{def}}\{f(a)\,|\,a\in S\}=\{b\in S'\,|\,存在a\in S使f(a)=b\}.
$$
3、设$f$是集合S到集合S'的一个映射，如果$f(S)=S'$，那么称$f$是**满射**（或$f$是S到S'上的映射）。$f$是满射当且仅当$f$的陪域中每一个元素都有至少一个原象。

如果映射$f$的定义域S中不同的元素的象也不同，那么称$f$是**单射**（或$f$是一对一映射）。$f$是单射当且仅当从$a_1,a_2\in S$且$f(a_1)=f(a_2)$可以推出$a_1=a_2。$

如果映射$f$既是单射，又是满射，那么称$f$是**双射**（或$f$是S到S'的一个一一对应）。$f$是双射当且仅当陪域中每一个元素都有唯一的一个原象。

映射$f$与映射$g$称为**相等**，如果他们的定义域相等，陪域相等，并且对应法则相同。（$即\forall x\in S,有f(x)=g(x)$）。

集合S到自身的一个映射，通常称为S上的一个**变换**。

4、定义2：映射$f:S\rightarrow S$，如果把S中每一个元素对应到它自身，即$\forall x\in S,有f(x)=x$，那么称$f$是**恒等映射**（或S上的**恒等变换**），记作：$1_s$。

5、定义3：相继施行映射$g:S\rightarrow S'和f:S'\rightarrow S''，得到S到S''$的一个映射，称为$f与g$的**乘积**（或**合成**），记作$fg$。即
$$
(fg)(a)\xlongequal{\text{def}}f(g(a)),\forall a\in S.
$$
定理1：映射的乘法适合结合律。即如果$h:S\rightarrow S',g:S'\rightarrow S'',f:S''\rightarrow S'''$，那么$f(gh)=(fg)h.$

注意映射的乘法不适合交换律，但对于$f:S\rightarrow S',有f1_s=1_sf=f.$

6、定义4：设$f:S\rightarrow S'$，如果存在一个映射$g:S'\rightarrow S使得fg=gf=1_s$，那么称映射$f$是可逆的，此时称$g是f$的一个**逆映射**。

定理2：映射$f:S\rightarrow S'$是可逆的充分必要条件为$f$是双射。

7、定义5：数域K上的向量空间$K^n 到K^s$的一个映射$\sigma$如果保持加法和数量乘法，即$\forall \alpha,\beta \in K^n,k\in K$，有
$$
\begin{aligned}
\sigma(\alpha+\beta)&=\sigma(\alpha)+\sigma(\beta),\\
\sigma(k\alpha)&=k\sigma(\alpha),
\end{aligned}
$$
那么称$\sigma是K^n 到K^s$的一个**线性映射**。

设A是数域K上$s \times n$矩阵，令
$$
\begin{aligned}
A:&K^n\rightarrow K^s\\&\alpha\mapsto A\alpha,
\end{aligned}\tag{1}
$$
则容易验证A是$\sigma是K^n 到K^s$的一个线性映射。

事实1：数域K上n元线性方程组$AX=\beta$有解
$$
\begin{aligned}
\iff&存在\gamma \in K^n,使得A\gamma=\beta\\
\iff&存在\gamma \in K^n,使得A(\gamma)=\beta\\
\iff&\beta \in \text{Im}A.
\end{aligned}
$$
事实2：设数域K上$s \times n$矩阵A的列向量组是$\alpha_1,\dots,\alpha_n$，则
$$
\begin{aligned}
&\beta\in \text{Im}A\\
\iff&线性方程组AX=\beta有解\\
\iff&\beta \in <\alpha_1,\dots,\alpha_n>.
\end{aligned}
$$
因此$\qquad \text{Im}A=<\alpha_1,\dots,\alpha_n>$

即，由（1）式定义的映射A的象（值域）等于矩阵A的列空间，从而Im$A$是$K^s$的一个子空间。

事实3：设数域K上齐次线性方程组$AX=\bold 0$的解空间是W，则
$$
\eta \in W \iff A\eta=\bold 0 \iff A(\eta)=\bold 0.
$$
8、定义6：设$\sigma 是K^n到K^s$的一个映射，$K^n$的一个子集$\{\alpha \in K^n|\sigma(\alpha)=\bold 0\}$称为$\sigma$的**核**，记作：Ker $\sigma$

容易验证Ker $\sigma$是$K^n$的一个子空间。

由（1）式定义的线性映射A的核等于齐次线性方程组$AX=\bold 0$的解空间。即：Ker $\sigma=W$

综上，有：
$$
dim \,\text{Ker}\,A+dim\,\text{Im}\,A=dim\,K^n.
$$

## 5 矩阵的相抵与相似 

### 5.1 等价关系与集合的划分

1、设S,M是两个集合，则集合  $\{(a,b)|a \in S,b \in W\}$  称为S与M的**笛卡儿积**，记作：$S \times M$。

2、定义1：设S是一个非空集合，我们把$S \times S$的一个子集W叫做S上的一个**二元关系**。如果$a,b)\in W$，那么称a与b有W关系；反之没有W关系。当a与b有W关系时，记作aWb，或$a\sim b$。

3、定义2：集合S上的一个二元关系$\sim$如果具有下述性质：$\forall a,b,c\in S$，有
$$
\begin{aligned}
&(1)a\sim a &（反身性）；\\
&(2)a\sim b\implies b\sim a& （对称性）；\\
&(3)a\sim b且b\sim c \implies a\sim c &（传递性）。
\end{aligned}
$$
那么称$\sim$是S上的一个**等价关系**。

4、定义3：设$\sim$是S上的一个等价关系，$a\in S$，令
$$
\bar{a}\xlongequal{\text{def}}\{x\in S|x\sim a\},
$$
则称$\bar{a}$是由$a$确定的**等价类**。

事实1：$a\in \bar{a}于是也把\bar{a}称为a的等价类。$

事实2：$x\in bar{a}\iff x\sim a.$

事实3：$\bar{x}=\bar{y}\iff x\sim y.$

5、定理1：设$\sim$是集合S上的一个等价关系，任取$a,b\in S$，则$\bar{a}=\bar{b}$或者$\bar{a}\cap\bar{b}=\varnothing$.

6、定义4：如果集合S是一些非空子集$S_i（i\in I，这里I表示指标集）$的并集，并且其中不相等的子集一定不相交，那么称集合$\{S_i|i\in I\}$是S的一个**划分**，记作：$\pi(S)$。

7、定理2：设$\sim$是集合S上的一个等价关系，则所有等价类组成的集合是S的一个划分，记作：$\pi_\sim(S)$。

8、定义5：设$\sim$是集合S上的一个等价关系。由所有等价类组成的集合称为S对于关系$\sim$的**商集**，记作：$S/\sim$。

### 5.2 矩阵的相抵

1、定义1：对于数域K上$s \times n$矩阵A和B，如果从A经过一系列初等行变换和初等列变换能变成矩阵B，那么称A与B是**相抵**的，记作：$A\overset{相抵}{\sim}B$。

容易验证相抵是$M_{s \times n}(K)$上的一个等价关系。在相抵关系下，矩阵A的等价类称为A的**相抵类**。

事实1：数域K上$s \times n$矩阵A和B相抵
$$
\begin{aligned}
\iff&A可以经过初等行变换和初等列变换变成B，\\
\iff&存在K上s级初等矩阵P_1,P_2,\dots,P_t与n级初等矩阵Q_1,Q_2,\dots,Q_m，使得\\
&P_t\dots P_2P_1AQ_1Q_2\dots Q_m=B.\\
\iff&存在K上s级可逆矩阵P与n级可逆矩阵Q，使得：\\
&PAQ=B.&(1)
\end{aligned}
$$
2、定理1：设数域K上$s \times n$矩阵A的秩为r。如果$r>0$，那么A相抵于下述形式的矩阵：
$$
\begin{pmatrix}
I_r&0\\
0&0
\end{pmatrix},\tag{2}
$$
称矩阵（2）为A的**相抵标准形**；如果r=0，那么A相抵于零矩阵，此时称A的相抵标准形是零矩阵。

3、定理2：数域K上$s \times n$矩阵A和B相抵当且仅当它们的秩相等。

4、推论1：设数域K上$s \times n$矩阵A的秩为$r(r>0)$，则存在K上的s级、n级可逆矩阵P、Q，使得
$$
A=P\begin{pmatrix}I_r&0\\0&0\end{pmatrix}Q.\tag{3}
$$

### 5.3 广义逆矩阵

1、定理1：设A是数域K上$s \times n$非零矩阵，则矩阵方程
$$
AXA=A\tag{1}
$$
一定有解。如果$tank(A)=r$，并且
$$
A=P\begin{pmatrix}I_r&0\\0&0\end{pmatrix}Q.\tag{2}
$$
其中P、Q分别是K上s级、n级可逆矩阵，那么矩阵方程（2）的通解为
$$
X=Q^{-1}\begin{pmatrix}I_r&B\\C&D\end{pmatrix}P_{-1}\tag{3}
$$
其中B、C、D分别是数域K上任意的$r \times (s-r),(n-r) \times r,(n-r)\times (s-r)$矩阵。

2、定义1：设A是数域K上$s \times n$矩阵，矩阵方程AXA=A的每一个解都称为A的一个**广义逆矩阵**，简称A的**广义逆**，用$A^-$表示A的任意一个广义逆。

任意一个$s \times n$矩阵都是$0_{s \times n}$的广义逆。

3、定理2（非齐次线性方程组的相容定理）：非齐次线性方程组$AX=\beta$有解的充分必要条件是：
$$
\beta=AA^-\beta.\tag{4}
$$
4、定理3（非齐次线性方程组的解的结构定理）：非齐次线性方程组$AX=\beta$有解时，它的通解为：
$$
X=A^-\beta.\tag{5}
$$


5、定理4（齐次线性方程组的解的结构定理）：数域K上n元齐次线性方程组AX=**0**的通解为：
$$
X=(I_n-A^-A)Z.\tag{6}
$$
其中$A^-$是A的任意给定的一个广义逆，Z取遍$K^n$中任意列向量。

推论1：设数域K上n元非齐次线性方程组$AX=\beta$有解，则它的通解为
$$
X=A^-\beta+(I_n-A^-A)Z.\tag{7}
$$
其中$A^-$是A的任意给定的一个广义逆，Z取遍$K^n$中任意列向量。

6、定义2：设A是复数域上$s \times n$矩阵，矩阵方程组
$$
\begin{cases}
AXA&=A\\
XAX&=X\\
(AX)^*&=AX\\
(XA)^*&=XA
\end{cases}\tag{8}
$$
称为A的**Penrose 方程组**，它的解称为A的**Moore-Penrose 广义逆**，记作：$A^+$。（8）式中$(AX)^*$表示把AX的每个元素取共轭复数得到的矩阵再转置。

7、定理5：如果A是复数域上$s \times n$非零矩阵，A的 Penrose 方程组总是有解，并且它的解唯一。设A=BC，其中B、C分别是列满秩与行满秩矩阵，则 Penrose 方程组的唯一解是
$$
X=C^*(CC^*)^{-1}(B^*B)^{-1}B^*.\tag{9}
$$

### 5.4 矩阵的相似

1、定义1：设A与B都是数域K上n级矩阵，如果存在数域K上一个n级可逆矩阵P，使得
$$
P^{-1}AP=B,\tag{1}
$$
那么称A与B是**相似**的，记作：$A\sim B$。

相似关系是一种等价关系，相似关系下的等价类称为**相似类**。相似具有下列性质：

性质1：如果$B_1=P^{-1}A_1P,\,B_2=P^{-1}A_2P$，那么
$$
\begin{aligned}
B_1+B_2&=P^{-1}(A_1+A_2)P,\\
B_1B_2&=P^{-1}(A_1A_2)P,\\
B_1^m&=P^{-1}A_1^mP,
\end{aligned}
$$
其中m是正整数。

性质2：相似的矩阵其行列式的值相等。

性质3：相似的矩阵或者都可逆，或者都不可逆；当他们可逆时，它们的你矩阵也相似。

性质4：相似的矩阵有相等的秩。

2、定义2：n级矩阵$A=(a_{ij})$的主对角线上元素的和称为A的**迹**，记作 tr(A)。即
$$
tr(A)=a_{11}+a_{22+\dots+a_{nn}}\tag{2}
$$
命题1：矩阵的迹具有下列性质：
$$
\begin{aligned}
tr(A+B)&=tr(A)+tr(B),\\
tr(kA)&=k\cdot tr(A),\\
tr(AB)&=tr(BA).
\end{aligned}
$$
由此可见，矩阵的迹是从矩阵乘法的非交换性中提取的可交换的量。

性质5：相似的矩阵有相等的迹。

性质2、4、5表明：矩阵的行列式、秩、迹都是相似关系下的不变量，简称为**相似不变量**。

3、如果n级矩阵A能够相似于一个对角矩阵，那么称A**可对角化**。

定理1：数域K上n级矩阵可对角化的充分必要条件是，$K^n$中有n个线性无关的列向量$\alpha_1,\alpha_2,\dots,\alpha_n$，以及K中有n个数$\lambda_1,\lambda_2,\dots,\lambda_n$（它们之中有些可能相等），使得
$$
A\alpha_i=\lambda_i\alpha_i,\qquad i=1,2,\dots,n.\tag{3}
$$
这时，令$P=（\alpha_1,\alpha_2,\dots,\alpha_n）$，则
$$
P^{-1}AP=diag\{\lambda_1,\lambda_2,\dots,\lambda_n\}.\tag{4}
$$

### 5.5 矩阵的特征值和特征向量

1、定义1：设A是数域K上n级矩阵，如果$K^n$中有非零列向量$\alpha$，使得
$$
A\alpha=\lambda_0\alpha,且\lambda_0\in K,
$$
那么称$\lambda_0$是A的一个**特征值**，称向量$\alpha$是A的属于特征值$\lambda_0$的一个**特征向量**。

如果$\alpha$是A的属于特征值$\lambda_0$的一个特征向量，那么显然，当$k\not=0时，k\alpha$也是A的属于特征值$\lambda_0$的一个特征向量。

注意：零向量不是A的特征向量。
$$
\begin{aligned}
&\lambda_0是A的一个特征值，\alpha是A的属于\lambda_0的一个特征向量\\
\iff&A\alpha=\lambda_0\alpha,\alpha\not=\bold 0,\lambda_0\in K\\
\iff&(\lambda_0I-A)\alpha=\bold 0,\alpha\not=\bold 0,\lambda_0\in K\\
\iff&\alpha 是齐次线性方程组(\lambda_0I-A)X=\bold 0的一个非零解，\lambda_0\in K\\
\iff&|\lambda_0I-A|=0,\alpha 是(\lambda_0I-A)X=\bold 0的一个非零解，\lambda_0\in K\\
\iff&\lambda_0是多项式|\lambda I-A|在K中的一个根，\alpha 是(\lambda_0I-A)X=\bold 0的一个非零解。
\end{aligned}
$$
把$|\lambda  I-A|$称为A的**特征多项式**。

2、定理1：设A是数域K上n级矩阵，则
$$
\begin{aligned}
&(1)\lambda_0 是A的一个特征值当且仅当\lambda_0是A的特征多项式|\lambda  I-A|在K中的一个根；\\
&(2)\alpha 是A的属于特征值\lambda_0的一个特征向量当且仅当\alpha是齐次线性方程组(\lambda_0I-A)X=\bold 0的一个非零解。
\end{aligned}
$$
设$\lambda_0$是A的一个特征值，把齐次线性方程组$(\lambda_0I-A)X=\bold 0$的解空间称为A的属于$\lambda_0$的**特征子空间**，其中全部非零向量就是A的属于$\lambda_0$的全部特征向量。

相似矩阵性质：

性质1：相似的矩阵具有相等的特征多项式。

性质2：相似的矩阵有相同的特征值（包括重复特征值数量，简称重数相同）。

由性质1、2看出，矩阵的特征多项式和特征值都是相似不变量。

命题1：设A是数域K上n级矩阵，则A的特征多项式$|\lambda  I-A|$是一个n次多项式，$\lambda^n$的系数是1，$\lambda^{n-1}$的系数是等于-tr(A)，常数项为$(-1)^n|A|，\lambda^{n-k}$的系数为A的所有k阶主子式的和乘以$(-1)^k,1\leqslant k<n$。

3、定义2：设A是数域K上n级矩阵，$\lambda_1$是A的一个特征值。把A的属于$\lambda_1$的特征子空间的维数叫做特征值$\lambda_1$的**几何重数**，而把$\lambda_1$作为作为A的特征多项式的根的重数叫做$\lambda_1$的**代数重数**，把代数重数简称为重数。

命题2：设$\lambda_1$是数域K上n级矩阵A的一个特征值，则$\lambda_1$的几何重数不超过它的代数重数。

### 5.6 矩阵可对角化的条件

1、定理1：数域K上n级矩阵A可对角化的充分必要条件是A有n个线性无关的特征向量$\alpha_1,\alpha_2,\dots,\alpha_n$，此时
$$
\begin{aligned}
&令&P&=(\alpha_1,\alpha_2,\dots,\alpha_n),\\
&则&P^{-1}AP&=diag\{\lambda_1,\lambda_2,\dots,\lambda_n \},
\end{aligned}
$$
其中$\lambda_i$是$\alpha_i$所属的特征值，$i=1,2,\dots,n$。上述对角矩阵称为A 的**相似标准形**，除了主对角线上元素的排列次序外，A的相似标准形是唯一的。

2、定理2：设$\lambda_1,\lambda_2$是数域K上n级矩阵A的不同的特征值，$\alpha_1,\alpha_2,\dots,\alpha_s与\beta_1,\beta_2,\dots,\beta_r$分别是A的属于$\lambda_1,\lambda_2$的线性无关的特征向量，则$\alpha_1,\alpha_2,\dots,\alpha_s,\beta_1,\beta_2,\dots,\beta_r$线性无关。

3、定理3：设$\lambda_1,\lambda_2,\dots,\lambda_m$是数域K上n级矩阵A的不同的特征值，$\alpha_{j1},\dots,\alpha_{jr_j}$是A的属于$\lambda_j$的线性无关的特征向量，$j=1,2,\dots,m$。则向量组
$$
\alpha_{11},\dots,\alpha_{ar_1},\dots\dots,\alpha_{m1},\dots,\alpha_{mr_m}
$$
线性无关。

推论1：n级矩阵A的属于不同特征值的特征向量是线性无关的。

4、定理4：数域K上n级矩阵A可对角化的充分必要条件是：A的属于不同特征值的特征子空间的维数之和等于n。

推论2：数域K上n级矩阵A如果有n个不同的特征值，那么A可对角化。

5、定理5：数域K上n级矩阵A可对角化的充分必要条件是：A的特征多项式的全部复根都属于K，并且A的每个特征值的几何重数等于它的代数重数。

### 5.7 实对称矩阵的对角化

1、定义1：实数域上的矩阵简称为实对称矩阵。

定理1：实对称矩阵的特征多项式的每一个复根都是实数，从而它们都是特征值。

2、定理2：实对称矩阵A的属于不同特征值的特征向量是正交的。

3、定义2：如果对于n级实矩阵A、B，存在一个n级正交矩阵T，使得$T^{-1}AT=B$，那么称A**正交相似**于B。

定理3：实对称矩阵一定正交相似于对角矩阵。

命题1：如果n级实矩阵A正交相似于一个对角矩阵D，那么A一定是对称矩阵。

命题2：两个n级实对称矩阵正交相似的充分必要条件是它们相似。

## 6 二次型$\cdot$矩阵的合同

### 6.1 二次型及其标准形

1、定义1：数域K上一个**n元二次型**是系数在K中的n个变量的二次齐次多项式，它的一般形式是
$$
\begin{aligned}
&f(x_1,x_2,\dots,x_n)=&a_{11}x_1^2+2a_{12}x_1x_2+2a_{13}x_1x_3+\cdots+2a_{1n}x_1x_n&\\
&&+a_{22}x_2^2+2a_{23}x_2x_3+\cdots+2a_{2n}x_2x_n&\\
&&+\cdots\qquad\cdots\qquad\cdots\qquad&\\
&&+a_{nn}x_n^2
\end{aligned}\tag{1}
$$
(1)式也可以写成
$$
f(x_1,x_2,\dots,x_n)=\sum_{i=1}^n\sum_{j=1}^na_{ij}x_ix_j,\tag{2}
$$
其中$a_{ij}=a_{ji},1\leqslant i,j\leqslant n$。把（2）式中的系数按原来顺序排成一个n级矩阵A：
$$
A=\begin{bmatrix} 
a_{11}&a_{12}&a_{13}&\cdots&a_{1n}\\
a_{21}&a_{22}&a_{23}&\cdots&a_{2n}\\
\vdots&\vdots&\vdots&&\vdots\\
a_{n1}&a_{n2}&a_{n3}&\cdots&a_{nn}
\end{bmatrix},\tag{3}
$$
则称A是**二次型$f(x_1,x_2,\dots,x_n)$的矩阵**，它是对称矩阵。显然二次型$f(x_1,x_2,\dots,x_n)$的矩阵是唯一的。令
$$
X=\begin{bmatrix}x_1\\x_2\\\vdots\\x_n \end{bmatrix},\tag{4}
$$
则二次型（1）可写成
$$
f(x_1,x_2,\dots,x_n)=X'AX,\tag{5}
$$
其中A是二次型$f(x_1,x_2,\dots,x_n)$的矩阵。

令$Y=(y_1,y_2,\cdots,y_n)'$，设C是数域K上的n级可逆矩阵，则关系式
$$
X=CY\tag{6}
$$
称为变量$x_1,x_2,\dots,x_n$到变量$y_1,y_2,\cdots,y_n$的一个**非退化线性变换**。

2、定义2：数域K上两个n元二次型$X'AX与Y'BY$，如果存在一个非退化线性变换$X=CY$，把$X'AX变成Y'BY$，那么称二次型$X'AX与Y'BY$**等价**，记作：$X'AX\cong Y'BY$。

3、定义3：数域K上两个n级矩阵A与B，如果存在K上一个n级可逆矩阵C，使得
$$
C'AC=B,\tag{7}
$$
那么称A与B**合同**，记作：$A\backsimeq B$。

4、命题1：数域K上两个n元二次型$X'AX与Y'BY$等价当且仅当n级对称矩阵A与B合同。

5、合同关系下，A的等价类称为A的**合同类**。

6、如果二次型$X'AX$等价于一个只含平方项的二次型，那么这个只含平方项的二次型称为$X'AX$的一个**标准形**。

7、如果对称矩阵A合同于一个对角矩阵，那么这个对角矩阵称为A的一个**合同标准形**。

8、命题2：实数域上n元二次型$X'AX$有一个标准形为
$$
\lambda_1y_1^2+\lambda_2y_2^2+\cdots+\lambda_ny_n^2,\tag{8}
$$


其中$\lambda_1,\lambda_2,\cdots,\lambda_n$是A的全部特征值。

9、如果T是正交矩阵，那么变量的替换$X=TX$称为**正交替换**。

10、引理1：设A、B都是数域K上n级矩阵，则A合同于B当且仅当A经过一系类成对初等行、列变换可以变成B，此时对$I$只作其中的初等列变换得到的可逆矩阵C，就使得$C'AC=B$。

定理1：数域K上任一对称矩阵都合同于一个对角矩阵。

11、定理2：数域K上任一n元二次型都等价于一个只含平方项的二次型。

命题3：数域K上n元二次型$X'AX$的任一标准形中，系数不为0的平方项个数等于它的矩阵A的秩，这个秩也称为**二次型$X'AX$的秩**。

### 6.2 实二次型的规范型

n元二次型$X'AX$经过一个适当的非退化线性替换$X=CY$可以化成下述形式的标准形：
$$
d_1y_1^2+\cdots+d_py_p^2-d_{p+1}y_{p+1}^2-\cdots-d_ry_r^2,\tag{1}
$$
其中$d_i>0,i=1,2,\cdots,r$。易知这个二次型的秩为r。再作一个非退化线性替换：
$$
\begin{aligned}
y_i&=\frac 1 {\sqrt{d_i}}z_i,\qquad i=1,2,\cdots,r.\\
y_j&=z_j,\qquad j=r+1,\cdots,n.
\end{aligned}\tag{2}
$$
则二次型（1）可变成
$$
z_1^2+\cdots+z_p^2-z_{p+1}^2-\cdots-z_r^2.\tag{3}
$$
因此二次型$X'AX$有形如（2）式的一个标准形，称它为二次型$X'AX$的**规范形**，它的特征是：只含平方项，且平方项的系数为1.-1或0；系数为1的平方项都在前面。实二次型$X'AX$的规范形（2）被两个自然数p和r决定。

若$X'AX$为复二次型，由于复数域负数可开根号，在经过形如（2）式的非线性退化过程可消去每项的正负性，从而得到下述形式标准形：
$$
z_1^2+z_2^2+\cdots+z_r^2.\tag{4}
$$
把这个标准形叫做复二次型$X'AX$的规范形。它的特征是：只含平方项，且平方项的系数为1或0.显然，复二次型$X'AX$的规范形完全由它的秩决定。

1、定理1（惯性定理）：n元实二次型$X'AX$的规范形是唯一的。

2、定义1：在实二次型$X'AX$的规范形中，系数为+1的平方项个数为p称为$X'AX$的**正惯性指数**，系数为-1的平方项个数r-1称为$X'AX$的**负惯性指数**；正惯性指数减去负惯性指数所得的差2p-r称为$X'AX$的**符号差**。

命题1：两个n元实二次型等价
$$
\begin{aligned}
\iff&它们的规范形相同\\
\iff&它们的秩相等，并且正惯性指数也相等。
\end{aligned}
$$
推论1：任一n级实对称矩阵A合同于对角矩阵$diag\{1,\cdots,1,-1,\cdots,-1,0,\cdots,0\}$，其中1的个数等于$X'AX$的正惯性指数，-1的个数等于$X'AX$的负惯性指数（分别把它们称为A的正惯性指数和负惯性指数），这个对角矩阵称为A的**合同规范形**。

推论2：两个n级实对称矩阵合同等价于：它们的秩相等，并且正惯性指数也相等。秩和正惯性指数是合同关系下的一组完全不变量。

3、定理2：复二次型$X'AX$的规范形是唯一的。

命题2：两个n元复二次型等价
$$
\begin{aligned}
\iff&它们的规范形相同\\
\iff&它们的秩相等。
\end{aligned}
$$


推论3：任一n级复对称矩阵A合同于对角阵：
$$
\begin{pmatrix}I_r&0\\0&0 \end{pmatrix},
$$
其中r=rank(A)。

推论4：两个n级复对称矩阵合同等价于：它们的秩相等。

### 6.3 正定二次型与正定矩阵

1、定义1：实二次型$X'AX$称为**正定**的，如果对于$R^n$中任意非零列向量$\alpha$，都有$\alpha 'A\alpha>0$。

2、定理1：n元实二次型$X'AX$是正定的当且仅当它的正惯性指数等于n。

推论1：n元实二次型$X'AX$​是正定的
$$
\begin{aligned}
\iff&它的规范形为：y_1^2+y_2^2+\cdots+y_n^2\\
\iff&它的标准形中n个系数全大于0
\end{aligned}
$$
3、定义2：实对称矩阵A称为正定的，如果实二次型$X'AX$是正定的。即对于$R^n$中任意非零列向量$\alpha$，有$\alpha 'A\alpha>0$。

4、定理2：n级实对称矩阵A是正定的
$$
\begin{aligned}
\iff&A的正惯性指数等于n\\
\iff&A\backsimeq I\\
\iff&A的合同标准形中主对角元全大于0\\
\iff&A的特征值全大于0
\end{aligned}
$$
推论2：与正定矩阵合同的实对称矩阵也是正定矩阵。

推论3：与正定二次型等价的实二次型也是正定的，从而非退化线性替换不改变实二次型的正定性。

推论4：正定矩阵的行列式大于0.

5、定理3：实对称矩阵A是正定的充分必要条件是：A的所有顺序主子式全大于0。

推论5：实二次型$X'AX$是正定的充分必要条件是：A的所有顺序主子式全大于0。

6、定义3：n元实二次型$X'AX$称为是**半正定（负定，半负定）**的，如果对于$R^n$中任意非零列向量$\alpha$，有
$$
\alpha 'A\alpha\geqslant0(\alpha 'A\alpha<0,\alpha 'A\alpha\leqslant0)
$$
如果$X'AX$既不是半正定的，又不是半负定的，那么称它是**不定的**。

定义4：实对称矩阵A称为**半正定（负定，半负定，不定）**的，如果实二次型$X'AX$是**半正定（负定，半负定，不定）**的。

7、定理4：
$$
\begin{aligned}
&(1)n元实二次型X'AX是半正定的\\
\iff &(2)它的正惯性指数等于它的秩\\
\iff&(3)它的规范形是y_1^2+y_2^2+\cdots+y_n^2(0\leqslant r\leqslant n)\\
\iff&(4)它的标准形中n个系数全非负。
\end{aligned}
$$
推论6：
$$
\begin{aligned}
&实对称矩阵A是半正定的\\
\iff&A\backsimeq \begin{pmatrix}I_r&0\\0&0\end{pmatrix}，其中r=rank(A)\\
\iff&A的合同标准形中n个系数全非负\\
\iff&A的特征值全非负。
\end{aligned}
$$
8、定理5：实对称矩阵A是半正定的当且仅当A的所有主子式全非负。

9、定理6：实对称矩阵A负定的充分必要条件是：它的奇数阶顺序主子式全小于0，偶数阶顺序主子式全大于0。

10、何塞矩阵（略）。