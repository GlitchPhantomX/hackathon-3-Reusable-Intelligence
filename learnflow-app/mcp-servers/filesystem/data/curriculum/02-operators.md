# Operators in Python

## Arithmetic Operators
- **+**: Addition
- **-**: Subtraction
- **\***: Multiplication
- **/**: Division (returns float)
- **//**: Floor division (returns integer)
- **%**: Modulo (remainder)
- **\*\***: Exponentiation

```python
x = 5
y = 3

print(x + y)  # 8
print(x - y)  # 2
print(x * y)  # 15
print(x / y)  # 1.666...
print(x // y) # 1
print(x % y)  # 2
print(x ** y) # 125
```

## Comparison Operators
- **==**: Equal to
- **!=**: Not equal to
- **<**: Less than
- **>**: Greater than
- **<=**: Less than or equal to
- **>=**: Greater than or equal to

## Logical Operators
- **and**: Returns True if both statements are true
- **or**: Returns True if one of the statements is true
- **not**: Reverse the result

```python
x = 5

print(x > 3 and x < 10)  # True
print(x > 3 or x < 4)    # True
print(not(x > 3 and x < 10))  # False
```