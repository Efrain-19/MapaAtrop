var wms_layers = [];


        var lyr_WazeIsrael_0 = new ol.layer.Tile({
            'title': 'Waze (Israel)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://il-livemap-tiles3.waze.com/tiles/{z}/{x}/{y}.png'
            })
        });
var format_readeEstudioComunadeConcepcin_1 = new ol.format.GeoJSON();
var features_readeEstudioComunadeConcepcin_1 = format_readeEstudioComunadeConcepcin_1.readFeatures(json_readeEstudioComunadeConcepcin_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_readeEstudioComunadeConcepcin_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_readeEstudioComunadeConcepcin_1.addFeatures(features_readeEstudioComunadeConcepcin_1);
var lyr_readeEstudioComunadeConcepcin_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_readeEstudioComunadeConcepcin_1, 
                style: style_readeEstudioComunadeConcepcin_1,
                popuplayertitle: 'Área de Estudio (Comuna de Concepción)',
                interactive: false,
                title: '<img src="styles/legend/readeEstudioComunadeConcepcin_1.png" /> Área de Estudio (Comuna de Concepción)'
            });
var format_RedVial_2 = new ol.format.GeoJSON();
var features_RedVial_2 = format_RedVial_2.readFeatures(json_RedVial_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RedVial_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RedVial_2.addFeatures(features_RedVial_2);
var lyr_RedVial_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RedVial_2, 
                style: style_RedVial_2,
                popuplayertitle: 'Red Vial',
                interactive: true,
                title: '<img src="styles/legend/RedVial_2.png" /> Red Vial'
            });
var format_AtropellosenConcepcin_3 = new ol.format.GeoJSON();
var features_AtropellosenConcepcin_3 = format_AtropellosenConcepcin_3.readFeatures(json_AtropellosenConcepcin_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AtropellosenConcepcin_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AtropellosenConcepcin_3.addFeatures(features_AtropellosenConcepcin_3);
var lyr_AtropellosenConcepcin_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AtropellosenConcepcin_3, 
                style: style_AtropellosenConcepcin_3,
                popuplayertitle: 'Atropellos en Concepción',
                interactive: true,
    title: 'Atropellos en Concepción<br />\
    <img src="styles/legend/AtropellosenConcepcin_3_0.png" /> Fallecidos<br />\
    <img src="styles/legend/AtropellosenConcepcin_3_1.png" /> Graves<br />\
    <img src="styles/legend/AtropellosenConcepcin_3_2.png" /> Menos Graves<br />\
    <img src="styles/legend/AtropellosenConcepcin_3_3.png" /> Leves<br />\
    <img src="styles/legend/AtropellosenConcepcin_3_4.png" /> Ilesos<br />' });

lyr_WazeIsrael_0.setVisible(true);lyr_readeEstudioComunadeConcepcin_1.setVisible(true);lyr_RedVial_2.setVisible(true);lyr_AtropellosenConcepcin_3.setVisible(true);
var layersList = [lyr_WazeIsrael_0,lyr_readeEstudioComunadeConcepcin_1,lyr_RedVial_2,lyr_AtropellosenConcepcin_3];
lyr_readeEstudioComunadeConcepcin_1.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'REGION': 'REGION', 'PROVINCIA': 'PROVINCIA', 'COMUNA': 'COMUNA', 'NOM_REGION': 'NOM_REGION', 'NOM_PROVIN': 'NOM_PROVIN', 'NOM_COMUNA': 'NOM_COMUNA', 'SUPERFICIE': 'SUPERFICIE', });
lyr_RedVial_2.set('fieldAliases', {'fid': 'fid', 'shape_leng': 'shape_leng', 'st_length_': 'st_length_', 'Nom_Ruta': 'Nom_Ruta', 'Rol_Mop': 'Rol_Mop', 'Clase_Ruta': 'Clase_Ruta', 'Tipo_Carpe': 'Tipo_Carpe', 'Catego': 'Catego', 'Cod_Region': 'Cod_Region', });
lyr_AtropellosenConcepcin_3.set('fieldAliases', {'fid': 'fid', 'Ano': 'Ano', 'Cod_Region': 'Cod_Region', 'Cod_Comuna': 'Cod_Comuna', 'Comuna': 'Comuna', 'TipoAccdte': 'TipoAccdte', 'Zona': 'Zona', 'Fallecidos': 'Fallecidos', 'Graves': 'Graves', 'Menos_Grav': 'Menos_Grav', 'Leves': 'Leves', 'Ilesos': 'Ilesos', 'CalleUno': 'CalleUno', 'CalleDos': 'CalleDos', 'Numero': 'Numero', 'lat': 'lat', 'lng': 'lng', 'Atropellos': 'Atropellos', });
lyr_readeEstudioComunadeConcepcin_1.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'REGION': 'TextEdit', 'PROVINCIA': 'TextEdit', 'COMUNA': 'TextEdit', 'NOM_REGION': 'TextEdit', 'NOM_PROVIN': 'TextEdit', 'NOM_COMUNA': 'TextEdit', 'SUPERFICIE': 'TextEdit', });
lyr_RedVial_2.set('fieldImages', {'fid': 'TextEdit', 'shape_leng': 'TextEdit', 'st_length_': 'TextEdit', 'Nom_Ruta': 'TextEdit', 'Rol_Mop': 'TextEdit', 'Clase_Ruta': 'Range', 'Tipo_Carpe': 'TextEdit', 'Catego': 'TextEdit', 'Cod_Region': 'Range', });
lyr_AtropellosenConcepcin_3.set('fieldImages', {'fid': 'TextEdit', 'Ano': 'Range', 'Cod_Region': 'Range', 'Cod_Comuna': 'Range', 'Comuna': 'TextEdit', 'TipoAccdte': 'Range', 'Zona': 'TextEdit', 'Fallecidos': 'Range', 'Graves': 'Range', 'Menos_Grav': 'Range', 'Leves': 'Range', 'Ilesos': 'Range', 'CalleUno': 'TextEdit', 'CalleDos': 'TextEdit', 'Numero': 'TextEdit', 'lat': 'TextEdit', 'lng': 'TextEdit', 'Atropellos': 'Range', });
lyr_readeEstudioComunadeConcepcin_1.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'REGION': 'no label', 'PROVINCIA': 'no label', 'COMUNA': 'no label', 'NOM_REGION': 'no label', 'NOM_PROVIN': 'no label', 'NOM_COMUNA': 'no label', 'SUPERFICIE': 'no label', });
lyr_RedVial_2.set('fieldLabels', {'fid': 'hidden field', 'shape_leng': 'hidden field', 'st_length_': 'hidden field', 'Nom_Ruta': 'inline label - always visible', 'Rol_Mop': 'hidden field', 'Clase_Ruta': 'hidden field', 'Tipo_Carpe': 'hidden field', 'Catego': 'inline label - always visible', 'Cod_Region': 'hidden field', });
lyr_AtropellosenConcepcin_3.set('fieldLabels', {'fid': 'hidden field', 'Ano': 'hidden field', 'Cod_Region': 'hidden field', 'Cod_Comuna': 'hidden field', 'Comuna': 'hidden field', 'TipoAccdte': 'hidden field', 'Zona': 'hidden field', 'Fallecidos': 'inline label - visible with data', 'Graves': 'inline label - always visible', 'Menos_Grav': 'inline label - always visible', 'Leves': 'inline label - always visible', 'Ilesos': 'inline label - always visible', 'CalleUno': 'inline label - always visible', 'CalleDos': 'inline label - always visible', 'Numero': 'inline label - always visible', 'lat': 'inline label - always visible', 'lng': 'inline label - always visible', 'Atropellos': 'inline label - always visible', });
lyr_AtropellosenConcepcin_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});