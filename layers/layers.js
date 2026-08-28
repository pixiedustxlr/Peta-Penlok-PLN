var wms_layers = [];


        var lyr_OpenTopoMap_0 = new ol.layer.Tile({
            'title': 'OpenTopoMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">Kartendaten: © OpenStreetMap-Mitwirkende, SRTM | Kartendarstellung: © OpenTopoMap (CC-BY-SA)</a>',
                url: 'https://a.tile.opentopomap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_OSMStandard_1 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleTerrain_2 = new ol.layer.Tile({
            'title': 'Google Terrain',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleHybrid_3 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_TapakBA_4 = new ol.format.GeoJSON();
var features_TapakBA_4 = format_TapakBA_4.readFeatures(json_TapakBA_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TapakBA_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TapakBA_4.addFeatures(features_TapakBA_4);
var lyr_TapakBA_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TapakBA_4, 
                style: style_TapakBA_4,
                popuplayertitle: 'TapakBA',
                interactive: true,
                title: '<img src="styles/legend/TapakBA_4.png" /> TapakBA'
            });
var format_row275kV_5 = new ol.format.GeoJSON();
var features_row275kV_5 = format_row275kV_5.readFeatures(json_row275kV_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_row275kV_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_row275kV_5.addFeatures(features_row275kV_5);
var lyr_row275kV_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_row275kV_5, 
                style: style_row275kV_5,
                popuplayertitle: 'row275kV',
                interactive: true,
                title: '<img src="styles/legend/row275kV_5.png" /> row275kV'
            });
var format_Tapak150kV_6 = new ol.format.GeoJSON();
var features_Tapak150kV_6 = format_Tapak150kV_6.readFeatures(json_Tapak150kV_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tapak150kV_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tapak150kV_6.addFeatures(features_Tapak150kV_6);
var lyr_Tapak150kV_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tapak150kV_6, 
                style: style_Tapak150kV_6,
                popuplayertitle: 'Tapak150kV',
                interactive: true,
                title: '<img src="styles/legend/Tapak150kV_6.png" /> Tapak150kV'
            });
var format_Row150kV_7 = new ol.format.GeoJSON();
var features_Row150kV_7 = format_Row150kV_7.readFeatures(json_Row150kV_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Row150kV_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Row150kV_7.addFeatures(features_Row150kV_7);
var lyr_Row150kV_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Row150kV_7, 
                style: style_Row150kV_7,
                popuplayertitle: 'Row150kV',
                interactive: true,
                title: '<img src="styles/legend/Row150kV_7.png" /> Row150kV'
            });
var group_PLN150kV = new ol.layer.Group({
                                layers: [lyr_Tapak150kV_6,lyr_Row150kV_7,],
                                fold: 'open',
                                title: 'PLN 150 kV'});
var group_PLN275kV = new ol.layer.Group({
                                layers: [lyr_TapakBA_4,lyr_row275kV_5,],
                                fold: 'open',
                                title: 'PLN 275 kV'});
var group_Basemap = new ol.layer.Group({
                                layers: [lyr_OpenTopoMap_0,lyr_OSMStandard_1,lyr_GoogleTerrain_2,lyr_GoogleHybrid_3,],
                                fold: 'open',
                                title: 'Basemap'});

lyr_OpenTopoMap_0.setVisible(true);lyr_OSMStandard_1.setVisible(true);lyr_GoogleTerrain_2.setVisible(true);lyr_GoogleHybrid_3.setVisible(true);lyr_TapakBA_4.setVisible(true);lyr_row275kV_5.setVisible(true);lyr_Tapak150kV_6.setVisible(true);lyr_Row150kV_7.setVisible(true);
var layersList = [group_Basemap,group_PLN275kV,group_PLN150kV];
lyr_TapakBA_4.set('fieldAliases', {'Id': 'Id', 'Kecamatan': 'Kecamatan', 'Kabupaten': 'Kabupaten', 'SumberData': 'SumberData', 'Update': 'Update', 'Desa_Kel': 'Desa_Kel', 'Luas_m2': 'Luas_m2', });
lyr_row275kV_5.set('fieldAliases', {'LEFT_FID': 'LEFT_FID', 'RIGHT_FID': 'RIGHT_FID', 'Update': 'Update', 'SumberData': 'SumberData', 'FID_1': 'FID_1', 'Panjang(m)': 'Panjang(m)', });
lyr_Tapak150kV_6.set('fieldAliases', {'Id': 'Id', 'Luas_m2': 'Luas_m2', 'Desa': 'Desa', 'Kecamatan': 'Kecamatan', 'Kabupaten': 'Kabupaten', 'SumberData': 'SumberData', 'Update': 'Update', 'Tipe': 'Tipe', });
lyr_Row150kV_7.set('fieldAliases', {'Tipe': 'Tipe', 'Desa': 'Desa', 'Kecamatan': 'Kecamatan', 'Kabupaten': 'Kabupaten', 'Panjang(m)': 'Panjang(m)', 'SumberData': 'SumberData', 'Update': 'Update', });
lyr_TapakBA_4.set('fieldImages', {'Id': 'Range', 'Kecamatan': 'TextEdit', 'Kabupaten': 'TextEdit', 'SumberData': 'TextEdit', 'Update': 'TextEdit', 'Desa_Kel': 'TextEdit', 'Luas_m2': 'TextEdit', });
lyr_row275kV_5.set('fieldImages', {'LEFT_FID': 'TextEdit', 'RIGHT_FID': 'TextEdit', 'Update': 'TextEdit', 'SumberData': 'TextEdit', 'FID_1': 'TextEdit', 'Panjang(m)': 'TextEdit', });
lyr_Tapak150kV_6.set('fieldImages', {'Id': '', 'Luas_m2': '', 'Desa': '', 'Kecamatan': '', 'Kabupaten': '', 'SumberData': '', 'Update': '', 'Tipe': '', });
lyr_Row150kV_7.set('fieldImages', {'Tipe': 'TextEdit', 'Desa': 'TextEdit', 'Kecamatan': 'TextEdit', 'Kabupaten': 'TextEdit', 'Panjang(m)': 'TextEdit', 'SumberData': 'TextEdit', 'Update': 'TextEdit', });
lyr_TapakBA_4.set('fieldLabels', {'Id': 'hidden field', 'Kecamatan': 'inline label - visible with data', 'Kabupaten': 'inline label - visible with data', 'SumberData': 'inline label - visible with data', 'Update': 'inline label - visible with data', 'Desa_Kel': 'inline label - visible with data', 'Luas_m2': 'inline label - visible with data', });
lyr_row275kV_5.set('fieldLabels', {'LEFT_FID': 'hidden field', 'RIGHT_FID': 'hidden field', 'Update': 'inline label - visible with data', 'SumberData': 'inline label - visible with data', 'FID_1': 'hidden field', 'Panjang(m)': 'inline label - visible with data', });
lyr_Tapak150kV_6.set('fieldLabels', {'Id': 'hidden field', 'Luas_m2': 'inline label - visible with data', 'Desa': 'inline label - visible with data', 'Kecamatan': 'inline label - visible with data', 'Kabupaten': 'inline label - visible with data', 'SumberData': 'inline label - visible with data', 'Update': 'inline label - visible with data', 'Tipe': 'inline label - visible with data', });
lyr_Row150kV_7.set('fieldLabels', {'Tipe': 'hidden field', 'Desa': 'inline label - visible with data', 'Kecamatan': 'inline label - visible with data', 'Kabupaten': 'inline label - visible with data', 'Panjang(m)': 'inline label - visible with data', 'SumberData': 'inline label - visible with data', 'Update': 'inline label - visible with data', });
lyr_Row150kV_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});