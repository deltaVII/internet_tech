ymaps.ready(init);

function init() {
    var map = new ymaps.Map("map", {
        center: [55.76, 37.64], 
        zoom: 10
    });

    var address = "Москва, Красная площадь, 1";
    ymaps.geocode(address).then(function (res) {
        var coordinates = res.geoObjects.get(0).geometry.getCoordinates();
                
        map.setCenter(coordinates, 15);

        var placemark = new ymaps.Placemark(
            coordinates,
            { balloonContent: address },
            { preset: 'islands#redIcon' }
        );
        map.geoObjects.add(placemark);
    });
}