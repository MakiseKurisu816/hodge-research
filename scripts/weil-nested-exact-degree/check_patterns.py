"""Sanity check for the powered-coordinate argument, using only rational numbers."""
from fractions import Fraction
from itertools import permutations, product

if not __debug__:
    raise RuntimeError("Assertions must be enabled")

def projected(A, B, perm, bits):
    assert sum(A) == sum(B) == -1
    v = [a-b for a, b in zip(A, B)]
    assert all(v) and all(A) and all(B)
    first = [Fraction(v[i], v[j]) * (-B[j] if bits[i] else A[j])
             for i, j in enumerate(perm)]
    second = [Fraction(v[i], v[j]) * (-A[j] if bits[i] else B[j])
              for i, j in enumerate(perm)]
    assert [x-y for x, y in zip(first, second)] == v
    assert sum(first) == sum(second)
    if not sum(first):
        return None
    return tuple(-x / sum(first) for x in first)

# This tests variation on the full affine plane, not on a fixed translated fiber.
A = (2, 5, -8)
directions = [(1, 3, -4), (3, 7, -10), (2, 7, -9), (5, -3, -2)]
def points(h):
    for s in (9, 10, 11):
        yield tuple(a-s*t for a,t in zip(A,h))

base = (0, 1, 2)
seen = [0, 0, 0]
for perm in permutations(base):
    for bits in product((0, 1), repeat=3):
        choices = [set(projected(A,B,perm,bits) for B in points(h)) - {None}
                   for h in directions]
        if any(bits):
            assert all(len(orbit) >= 2 for orbit in choices)
            seen[2] += 1
        elif perm != base:
            assert all(len(orbit)==1 for orbit in choices)
            assert len(set.union(*choices)) > 1
            seen[1] += 1
        else:
            assert all(orbit == {A} for orbit in choices)
            seen[0] += 1
assert seen == [1,5,42]
print("identity, pure nonidentity permutations, patterns with swaps:", *seen)
assert Fraction(21*5292,21**3) == 12
d = 21*126
I = 21**3 * d**2
numerator = 9 * (144 + 6*42) * I
ordered = 3**3 * 7**5
answer, residual = divmod(numerator, ordered)
assert (I, numerator, ordered, answer, residual) == (
    64839187476, 231086864164464, 453789, 509238576, 0)
assert answer == 15876 * 32076
print("intersection, numerator, ordered degree, final degree:", I, numerator, ordered, answer)
