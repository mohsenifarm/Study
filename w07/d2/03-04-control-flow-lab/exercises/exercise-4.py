# exercise-04 What kind of Triangle?

# Write the code that:
# 1. Prompts the user to enter the three lengths of a triangle (one at a time):
#      Enter the lengths of three side of a triangle:
#      a: 
#      b:
#      c:
# 2. Write the code that determines if the triangle is:
#      equalateral - all three sides are equal in length
#      scalene - all three sides are unequal in length
#      isosceles - two sides are the same length
# 3. Print a message such as:
#      - A triangle with sides of <a>, <b> & <c> is a <type of triangle> triangle

len = print('Enter the lengths of three side of a triangle : ')
len1 = input("a: ")
len2 = input("b: ")
len3 = input("c: ")

if len1 == len2 and len1 == len3:
    print('equalateral')
elif len1 != len2 and len1 != len3:
    print('scalene')
elif len1 == len2 or len2 == len3 or len1 == len3:
    print('isosceles')
