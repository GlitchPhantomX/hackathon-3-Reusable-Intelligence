# Loops in Python

## For Loops
Used to iterate over a sequence (list, tuple, string, or range).

```python
# Loop through a range
for i in range(5):
    print(i)  # Prints 0, 1, 2, 3, 4

# Loop through a list
fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print(fruit)
```

## While Loops
Executes while a condition is true.

```python
count = 0
while count < 5:
    print(count)
    count += 1
```

## Loop Control
- **break**: Exit the loop
- **continue**: Skip to next iteration

```python
for i in range(10):
    if i == 5:
        break
    print(i)  # Prints 0-4
```