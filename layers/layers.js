var wms_layers = [];


        var lyr_Positronnolabelsretina_0 = new ol.layer.Tile({
            'title': 'Positron [no labels] (retina)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 4.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}@2x.png'
            })
        });
var format_Dissolved_1 = new ol.format.GeoJSON();
var features_Dissolved_1 = format_Dissolved_1.readFeatures(json_Dissolved_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Dissolved_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Dissolved_1.addFeatures(features_Dissolved_1);
var lyr_Dissolved_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Dissolved_1, 
                style: style_Dissolved_1,
                popuplayertitle: 'Dissolved',
                interactive: true,
                title: '<img src="styles/legend/Dissolved_1.png" /> Dissolved'
            });
var format_Administrasi_Malang_2 = new ol.format.GeoJSON();
var features_Administrasi_Malang_2 = format_Administrasi_Malang_2.readFeatures(json_Administrasi_Malang_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Administrasi_Malang_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Administrasi_Malang_2.addFeatures(features_Administrasi_Malang_2);
var lyr_Administrasi_Malang_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Administrasi_Malang_2, 
                style: style_Administrasi_Malang_2,
                popuplayertitle: 'Administrasi_Malang',
                interactive: true,
                title: '<img src="styles/legend/Administrasi_Malang_2.png" /> Administrasi_Malang'
            });
var format_5KM_3 = new ol.format.GeoJSON();
var features_5KM_3 = format_5KM_3.readFeatures(json_5KM_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_5KM_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_5KM_3.addFeatures(features_5KM_3);
var lyr_5KM_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_5KM_3, 
                style: style_5KM_3,
                popuplayertitle: '5KM',
                interactive: true,
                title: '<img src="styles/legend/5KM_3.png" /> 5KM'
            });
var format_3KM_4 = new ol.format.GeoJSON();
var features_3KM_4 = format_3KM_4.readFeatures(json_3KM_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_3KM_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_3KM_4.addFeatures(features_3KM_4);
var lyr_3KM_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_3KM_4, 
                style: style_3KM_4,
                popuplayertitle: '3KM',
                interactive: true,
                title: '<img src="styles/legend/3KM_4.png" /> 3KM'
            });
var format_1km_5 = new ol.format.GeoJSON();
var features_1km_5 = format_1km_5.readFeatures(json_1km_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_1km_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_1km_5.addFeatures(features_1km_5);
var lyr_1km_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_1km_5, 
                style: style_1km_5,
                popuplayertitle: '1km',
                interactive: true,
                title: '<img src="styles/legend/1km_5.png" /> 1km'
            });
var format_FasilitasKesehatanMalang_6 = new ol.format.GeoJSON();
var features_FasilitasKesehatanMalang_6 = format_FasilitasKesehatanMalang_6.readFeatures(json_FasilitasKesehatanMalang_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FasilitasKesehatanMalang_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FasilitasKesehatanMalang_6.addFeatures(features_FasilitasKesehatanMalang_6);
var lyr_FasilitasKesehatanMalang_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FasilitasKesehatanMalang_6, 
                style: style_FasilitasKesehatanMalang_6,
                popuplayertitle: 'Fasilitas Kesehatan Malang',
                interactive: true,
                title: '<img src="styles/legend/FasilitasKesehatanMalang_6.png" /> Fasilitas Kesehatan Malang'
            });
var group_Muncul = new ol.layer.Group({
                                layers: [lyr_Administrasi_Malang_2,lyr_5KM_3,lyr_3KM_4,lyr_1km_5,lyr_FasilitasKesehatanMalang_6,],
                                fold: 'open',
                                title: 'Muncul'});

lyr_Positronnolabelsretina_0.setVisible(true);lyr_Dissolved_1.setVisible(true);lyr_Administrasi_Malang_2.setVisible(true);lyr_5KM_3.setVisible(true);lyr_3KM_4.setVisible(true);lyr_1km_5.setVisible(true);lyr_FasilitasKesehatanMalang_6.setVisible(true);
var layersList = [lyr_Positronnolabelsretina_0,lyr_Dissolved_1,group_Muncul];
lyr_Dissolved_1.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Administrasi_Malang_2.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_5KM_3.set('fieldAliases', {'fid': 'fid', 'NAMOBJ': 'NAMOBJ', 'LUAS': 'LUAS', 'REMARK': 'REMARK', 'TIPSHT': 'TIPSHT', 'FCODE': 'FCODE', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'FSKADD': 'FSKADD', 'type': 'type', 'start': 'start', });
lyr_3KM_4.set('fieldAliases', {'fid': 'fid', 'NAMOBJ': 'NAMOBJ', 'LUAS': 'LUAS', 'REMARK': 'REMARK', 'TIPSHT': 'TIPSHT', 'FCODE': 'FCODE', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'FSKADD': 'FSKADD', 'type': 'type', 'start': 'start', });
lyr_1km_5.set('fieldAliases', {'fid': 'fid', 'NAMOBJ': 'NAMOBJ', 'LUAS': 'LUAS', 'REMARK': 'REMARK', 'TIPSHT': 'TIPSHT', 'FCODE': 'FCODE', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'FSKADD': 'FSKADD', 'type': 'type', 'start': 'start', });
lyr_FasilitasKesehatanMalang_6.set('fieldAliases', {'fid': 'fid', 'NAMOBJ': 'NAMOBJ', 'LUAS': 'LUAS', 'REMARK': 'REMARK', 'Foto': 'Foto', });
lyr_Dissolved_1.set('fieldImages', {'KDPPUM': '', 'NAMOBJ': '', 'REMARK': '', 'KDPBPS': '', 'FCODE': '', 'LUASWH': '', 'UUPP': '', 'SRS_ID': '', 'LCODE': '', 'METADATA': '', 'KDEBPS': '', 'KDEPUM': '', 'KDCBPS': '', 'KDCPUM': '', 'KDBBPS': '', 'KDBPUM': '', 'WADMKD': '', 'WIADKD': '', 'WADMKC': '', 'WIADKC': '', 'WADMKK': '', 'WIADKK': '', 'WADMPR': '', 'WIADPR': '', 'TIPADM': '', 'SHAPE_Leng': '', 'SHAPE_Area': '', });
lyr_Administrasi_Malang_2.set('fieldImages', {'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_5KM_3.set('fieldImages', {'fid': '', 'NAMOBJ': '', 'LUAS': '', 'REMARK': '', 'TIPSHT': '', 'FCODE': '', 'SRS_ID': '', 'LCODE': '', 'METADATA': '', 'FSKADD': '', 'type': '', 'start': '', });
lyr_3KM_4.set('fieldImages', {'fid': '', 'NAMOBJ': '', 'LUAS': '', 'REMARK': '', 'TIPSHT': '', 'FCODE': '', 'SRS_ID': '', 'LCODE': '', 'METADATA': '', 'FSKADD': '', 'type': '', 'start': '', });
lyr_1km_5.set('fieldImages', {'fid': '', 'NAMOBJ': '', 'LUAS': '', 'REMARK': '', 'TIPSHT': '', 'FCODE': '', 'SRS_ID': '', 'LCODE': '', 'METADATA': '', 'FSKADD': '', 'type': '', 'start': '', });
lyr_FasilitasKesehatanMalang_6.set('fieldImages', {'fid': 'TextEdit', 'NAMOBJ': 'TextEdit', 'LUAS': 'TextEdit', 'REMARK': 'TextEdit', 'Foto': 'ExternalResource', });
lyr_Dissolved_1.set('fieldLabels', {'KDPPUM': 'no label', 'NAMOBJ': 'no label', 'REMARK': 'no label', 'KDPBPS': 'no label', 'FCODE': 'no label', 'LUASWH': 'no label', 'UUPP': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDBBPS': 'no label', 'KDBPUM': 'no label', 'WADMKD': 'no label', 'WIADKD': 'no label', 'WADMKC': 'no label', 'WIADKC': 'no label', 'WADMKK': 'no label', 'WIADKK': 'no label', 'WADMPR': 'no label', 'WIADPR': 'no label', 'TIPADM': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_Administrasi_Malang_2.set('fieldLabels', {'KDPPUM': 'no label', 'NAMOBJ': 'no label', 'REMARK': 'no label', 'KDPBPS': 'no label', 'FCODE': 'no label', 'LUASWH': 'no label', 'UUPP': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDBBPS': 'no label', 'KDBPUM': 'no label', 'WADMKD': 'no label', 'WIADKD': 'no label', 'WADMKC': 'no label', 'WIADKC': 'no label', 'WADMKK': 'no label', 'WIADKK': 'no label', 'WADMPR': 'no label', 'WIADPR': 'no label', 'TIPADM': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_5KM_3.set('fieldLabels', {'fid': 'no label', 'NAMOBJ': 'no label', 'LUAS': 'no label', 'REMARK': 'no label', 'TIPSHT': 'no label', 'FCODE': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'FSKADD': 'no label', 'type': 'no label', 'start': 'no label', });
lyr_3KM_4.set('fieldLabels', {'fid': 'no label', 'NAMOBJ': 'no label', 'LUAS': 'no label', 'REMARK': 'no label', 'TIPSHT': 'no label', 'FCODE': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'FSKADD': 'no label', 'type': 'no label', 'start': 'no label', });
lyr_1km_5.set('fieldLabels', {'fid': 'no label', 'NAMOBJ': 'no label', 'LUAS': 'no label', 'REMARK': 'no label', 'TIPSHT': 'no label', 'FCODE': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'FSKADD': 'no label', 'type': 'no label', 'start': 'no label', });
lyr_FasilitasKesehatanMalang_6.set('fieldLabels', {'fid': 'no label', 'NAMOBJ': 'inline label - always visible', 'LUAS': 'inline label - always visible', 'REMARK': 'inline label - visible with data', 'Foto': 'inline label - always visible', });
lyr_FasilitasKesehatanMalang_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});