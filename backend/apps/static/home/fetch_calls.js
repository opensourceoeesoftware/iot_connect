export async function getUsers() {
    let url = '/userscount';
    try {
        let res = await fetch(url);
        
        if (res.status== 200)
        return await res.json();
        else return false
    } catch (error) {
        return false
    }
}
export async function getregions() {
    let url = '/regions';
    try {
        let res = await fetch(url);
        
        if (res.status== 200)
        return await res.json();
        else return false
    } catch (error) {
        return false
    }
}
export async function getTest(product_id,marker) {
    let url = '/users/?id=' + product_id + "&marker=" + marker;
    try {
        let res = await fetch(url);
        
        if (res.status== 200)
        return await res.json();
        else return false
    } catch (error) {
        return false
    }
}
export async function setLight(r1,g1,b1,s1,f1,s2,f2) {
    let url = '/lights/?' + 'r1= +' + r1 + '&g1= +' + g1 + '&b1= +' + b1 + '&s1='+ s1 + '&f1=' + f1 + '&s2='+ s2 + '&f2=' + f2 ;
    try {
        let res = await fetch(url);
        
        if (res.status== 200)
        return await res.json();
        else return false
    } catch (error) {
        return false
    }
}

export async function getLines() {
  let url = '/lines';
  try {
      let res = await fetch(url);
      
      if (res.status== 200)
      return await res.json();
      else return false
  } catch (error) {
      
      return false
  }
}
export async function getProducts() {
  let url = '/products';
  try {
      let res = await fetch(url);
      
      if (res.status== 200)
      return await res.json();
      else return false
  } catch (error) {
      
      return false
  }
}

// Example POST method implementation:
function getCookie(name) {

    const csrftoken = document.querySelector("[name=csrfmiddlewaretoken]");
    return csrftoken.value;
  }



export async function postData(url = '', data = {}) {
    // Default options are marked with *
    var cookie = getCookie('csrfmiddlewaretoken')
    
    const response = await fetch(url, {
      method: 'POST', // *GET, POST, PUT, DELETE, etc.
      mode: 'cors', // no-cors, *cors, same-origin
      cache: 'no-cache', // *default, no-cache, reload, force-cache, only-if-cached
      credentials: 'same-origin', // include, *same-origin, omit
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': cookie
        // 'Content-Type': 'application/x-www-form-urlencoded',
      },
      redirect: 'follow', // manual, *follow, error
      referrerPolicy: 'no-referrer', // no-referrer, *no-referrer-when-downgrade, origin, origin-when-cross-origin, same-origin, strict-origin, strict-origin-when-cross-origin, unsafe-url
      body: JSON.stringify(data) // body data type must match "Content-Type" header
    });
    return response // parses JSON response into native JavaScript objects
  }

  export async function getTests() {
    let url = '/tests';
    try {
        let res = await fetch(url);
        
        if (res.status== 200)
        return await res.json();
        else return false
    } catch (error) {
    }
}

  
export async function filterTests(line_id,product_id,region_id) {
    let url = '/testss/?line__id=' + line_id + "&product__id=" + product_id + "&region__id=" + region_id;
    try {
        let res = await fetch(url);
        
        if (res.status== 200)
        return await res.json();
        else return false
    } catch (error) {
    }
}
  
export async function filterTestsWithDate(line_id,product_id,region_id,from,to) {
    let url = '/testss/?line__id=' + line_id + "&product__id=" + product_id + "&region__id=" + region_id + "&created_at=" +from + "&created_at__lte=" + to;
    try {
        let res = await fetch(url);
        
        if (res.status== 200)
        return await res.json();
        else return false
    } catch (error) {
    }
}
  
