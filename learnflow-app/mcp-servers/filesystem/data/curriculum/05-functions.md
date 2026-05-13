# Functions in Python

## Defining Functions
Functions are defined using the `def` keyword followed by the function name and parentheses.

```python
def greet():
    print("Hello, world!")

# Call the function
greet()  # Output: Hello, world!
```

## Function Parameters
Functions can take parameters (arguments) to pass values into the function.

```python
def greet(name):
    print(f"Hello, {name}!")

greet("Alice")  # Output: Hello, Alice!
greet("Bob")    # Output: Hello, Bob!
```

## Return Values
Functions can return values using the `return` statement.

```python
def add(a, b):
    return a + b

result = add(3, 5)
print(result)  # Output: 8
```

## Default Parameters
You can provide default values for parameters.

```python
def greet(name, greeting="Hello"):
    print(f"{greeting}, {name}!")

greet("Alice")           # Output: Hello, Alice!
greet("Bob", "Hi")       # Output: Hi, Bob!
```

## Keyword Arguments
You can specify arguments by name when calling a function.

```python
def describe_pet(animal_type, pet_name):
    print(f"I have a {animal_type} named {pet_name}.")

describe_pet(pet_name="Whiskers", animal_type="cat")
```

## Practice
Create a function that takes two numbers and returns their product!