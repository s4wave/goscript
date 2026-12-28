package main

type named interface{ Name() string }

type cat struct{ kittens []string }

func (c *cat) Name() string { return "cat" }

type dog struct{ age int }

func (d dog) Name() string { return "dog" }

// only returns the values that are a T, which no parameter uses.
func only[T named](values []named) []T {
	var matches []T
	for _, value := range values {
		if match, ok := value.(T); ok {
			matches = append(matches, match)
		}
	}
	return matches
}

// byName returns a map of the values that are a T.
func byName[T named](values []named) map[string]T {
	matches := map[string]T{}
	for _, match := range only[T](values) {
		matches[match.Name()] = match
	}
	return matches
}

func main() {
	values := []named{&cat{kittens: []string{"a", "b"}}, dog{age: 3}}
	println(len(only[*cat](values)[0].kittens))
	println(only[dog](values)[0].age)
	println(byName[*cat](values)["cat"].kittens[1])
}
