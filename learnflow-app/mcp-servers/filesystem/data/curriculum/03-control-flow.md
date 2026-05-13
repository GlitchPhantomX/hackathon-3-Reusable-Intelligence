# Control Flow in Python

## Conditional Statements
Conditional statements allow us to execute different code based on certain conditions.

### If Statement
```python
x = 5

if x > 0:
    print("x is positive")
```

### If-Else Statement
```python
x = -3

if x > 0:
    print("x is positive")
else:
    print("x is not positive")
```

### If-Elif-Else Statement
```python
x = 0

if x > 0:
    print("x is positive")
elif x < 0:
    print("x is negative")
else:
    print("x is zero")
```

## Indentation
Python uses indentation to define code blocks instead of brackets.

```python
x = 5

if x > 0:
    print("This is inside the if block")
    print("So is this")
print("This is outside the if block")
```

## Nested Conditions
You can have if statements inside other if statements.

```python
x = 10
y = 5

if x > 5:
    if y > 2:
        print("Both conditions are true")
```