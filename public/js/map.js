    let maptoken = mapToken;
    console.log(maptoken);
    const map = new mapboxgl.Map({
        accessToken: maptoken,
        container: 'map', // container ID
        center: [-71.06776, 42.35816], // starting position [lng, lat]. Note that lat must be set between -90 and 90
        zoom: 9  // starting zoom
    });
