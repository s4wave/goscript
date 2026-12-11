package main

import "encoding/json"

// DeviceAuthResponse mirrors golang.org/x/oauth2's device auth response,
// whose UnmarshalJSON decodes through an anonymous struct that embeds a
// pointer to a local alias of the receiver type. Its Expiry clashes with the
// outer ExpiresIn on the JSON name "expires_in", and the shallower outer
// field wins.
type DeviceAuthResponse struct {
	DeviceCode      string `json:"device_code"`
	UserCode        string `json:"user_code"`
	VerificationURI string `json:"verification_uri"`
	Expiry          int64  `json:"expires_in,omitempty"`
	Interval        int64  `json:"interval,omitempty"`
}

func (c *DeviceAuthResponse) UnmarshalJSON(data []byte) error {
	type Alias DeviceAuthResponse
	aux := &struct {
		ExpiresIn       int64  `json:"expires_in"`
		VerificationURL string `json:"verification_url"`
		*Alias
	}{
		Alias: (*Alias)(c),
	}
	if err := json.Unmarshal(data, &aux); err != nil {
		return err
	}
	if aux.ExpiresIn != 0 {
		c.Expiry = 1000 + aux.ExpiresIn
	}
	if c.VerificationURI == "" {
		c.VerificationURI = aux.VerificationURL
	}
	return nil
}

// Inner is embedded by value in an anonymous struct.
type Inner struct {
	A string `json:"a"`
	B int
}

// P and Q clash on N and on the JSON name "t" at the same depth, so
// encoding/json drops both names; the outer M hides Q.M.
type P struct {
	N int
	T int `json:"t"`
}

type Q struct {
	N  int
	T2 int `json:"t"`
	M  int
}

// R and S clash on the JSON name "V" at the same depth; R's field is tagged
// and S's is not, so R's wins.
type R struct {
	X int `json:"V"`
}

type S struct {
	V int
}

func clashes() {
	var c struct {
		P
		Q
		M int
	}
	if err := json.Unmarshal([]byte(`{"N":1,"t":2,"M":3}`), &c); err != nil {
		println("error:", err.Error())
		return
	}
	println("clash decode:", c.P.N, c.Q.N, c.P.T, c.Q.T2, c.M, c.Q.M)
	c.P.N, c.Q.N, c.P.T, c.Q.T2, c.Q.M = 5, 6, 7, 8, 9
	out, err := json.Marshal(c)
	if err != nil {
		println("error:", err.Error())
		return
	}
	println("clash marshal:", string(out))

	var d struct {
		R
		S
	}
	if err := json.Unmarshal([]byte(`{"V":4}`), &d); err != nil {
		println("error:", err.Error())
		return
	}
	println("tagged decode:", d.R.X, d.S.V)
	d.S.V = 10
	out, err = json.Marshal(d)
	if err != nil {
		println("error:", err.Error())
		return
	}
	println("tagged marshal:", string(out))
}

func main() {
	var da DeviceAuthResponse
	data := []byte(`{"device_code":"dc","user_code":"uc","verification_url":"https://x/device","expires_in":1800,"interval":5}`)
	if err := json.Unmarshal(data, &da); err != nil {
		println("error:", err.Error())
		return
	}
	println("device:", da.DeviceCode, da.UserCode, da.VerificationURI, da.Interval, da.Expiry)

	var v struct {
		Inner
		C bool `json:"c"`
	}
	if err := json.Unmarshal([]byte(`{"a":"x","B":2,"c":true}`), &v); err != nil {
		println("error:", err.Error())
		return
	}
	println("value:", v.A, v.B, v.C)

	out, err := json.Marshal(v)
	if err != nil {
		println("error:", err.Error())
		return
	}
	println("marshal:", string(out))

	clashes()
}
