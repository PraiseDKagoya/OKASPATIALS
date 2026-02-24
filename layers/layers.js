ol.proj.proj4.register(proj4);
//ol.proj.get("").setExtent([-1067607.581752, 7507361.163624, 2774915.582606, 9618982.677847]);
var wms_layers = [];

var format_Malawi_TAs_Wards_Areas_0 = new ol.format.GeoJSON();
var features_Malawi_TAs_Wards_Areas_0 = format_Malawi_TAs_Wards_Areas_0.readFeatures(json_Malawi_TAs_Wards_Areas_0, 
            {dataProjection: 'EPSG:4326', featureProjection: ''});
var jsonSource_Malawi_TAs_Wards_Areas_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Malawi_TAs_Wards_Areas_0.addFeatures(features_Malawi_TAs_Wards_Areas_0);
var lyr_Malawi_TAs_Wards_Areas_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Malawi_TAs_Wards_Areas_0, 
                style: style_Malawi_TAs_Wards_Areas_0,
                popuplayertitle: 'Malawi_TAs_Wards_Areas',
                interactive: false,
                title: '<img src="styles/legend/Malawi_TAs_Wards_Areas_0.png" /> Malawi_TAs_Wards_Areas'
            });
var format_districtbnd_1 = new ol.format.GeoJSON();
var features_districtbnd_1 = format_districtbnd_1.readFeatures(json_districtbnd_1, 
            {dataProjection: 'EPSG:4326', featureProjection: ''});
var jsonSource_districtbnd_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_districtbnd_1.addFeatures(features_districtbnd_1);
var lyr_districtbnd_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_districtbnd_1, 
                style: style_districtbnd_1,
                popuplayertitle: 'district bnd',
                interactive: false,
    title: 'district bnd<br />\
    <img src="styles/legend/districtbnd_1_0.png" /> Balaka<br />\
    <img src="styles/legend/districtbnd_1_1.png" /> Blantyre<br />\
    <img src="styles/legend/districtbnd_1_2.png" /> Chikwawa<br />\
    <img src="styles/legend/districtbnd_1_3.png" /> Chiradzulu<br />\
    <img src="styles/legend/districtbnd_1_4.png" /> Chitipa<br />\
    <img src="styles/legend/districtbnd_1_5.png" /> Dedza<br />\
    <img src="styles/legend/districtbnd_1_6.png" /> Dowa<br />\
    <img src="styles/legend/districtbnd_1_7.png" /> Karonga<br />\
    <img src="styles/legend/districtbnd_1_8.png" /> Kasungu<br />\
    <img src="styles/legend/districtbnd_1_9.png" /> Lilongwe<br />\
    <img src="styles/legend/districtbnd_1_10.png" /> Machinga<br />\
    <img src="styles/legend/districtbnd_1_11.png" /> Mangochi<br />\
    <img src="styles/legend/districtbnd_1_12.png" /> Mchinji<br />\
    <img src="styles/legend/districtbnd_1_13.png" /> Mulanje<br />\
    <img src="styles/legend/districtbnd_1_14.png" /> Mwanza<br />\
    <img src="styles/legend/districtbnd_1_15.png" /> Mzimba<br />\
    <img src="styles/legend/districtbnd_1_16.png" /> Neno<br />\
    <img src="styles/legend/districtbnd_1_17.png" /> Nkhata Bay<br />\
    <img src="styles/legend/districtbnd_1_18.png" /> Nkhotakota<br />\
    <img src="styles/legend/districtbnd_1_19.png" /> Nsanje<br />\
    <img src="styles/legend/districtbnd_1_20.png" /> Ntcheu<br />\
    <img src="styles/legend/districtbnd_1_21.png" /> Ntchisi<br />\
    <img src="styles/legend/districtbnd_1_22.png" /> Phalombe<br />\
    <img src="styles/legend/districtbnd_1_23.png" /> Rumphi<br />\
    <img src="styles/legend/districtbnd_1_24.png" /> Salima<br />\
    <img src="styles/legend/districtbnd_1_25.png" /> Thyolo<br />\
    <img src="styles/legend/districtbnd_1_26.png" /> Zomba<br />\
    <img src="styles/legend/districtbnd_1_27.png" /> <br />' });

lyr_Malawi_TAs_Wards_Areas_0.setVisible(true);lyr_districtbnd_1.setVisible(true);
var layersList = [lyr_Malawi_TAs_Wards_Areas_0,lyr_districtbnd_1];
lyr_Malawi_TAs_Wards_Areas_0.set('fieldAliases', {'REG_NAME': 'REG_NAME', 'REG_CODE': 'REG_CODE', 'DIST_NAME': 'DIST_NAME', 'TYPE_NAME': 'TYPE_NAME', 'ADM_DESIGN': 'ADM_DESIGN', 'DIST_CODE': 'DIST_CODE', 'ADM_CODE': 'ADM_CODE', });
lyr_districtbnd_1.set('fieldAliases', {'AREA': 'AREA', 'PERIMETER': 'PERIMETER', 'MA_DIST_': 'MA_DIST_', 'MA_DIST_ID': 'MA_DIST_ID', 'HECTARES': 'HECTARES', 'KM_SQ': 'KM_SQ', 'DIST_NAME': 'DIST_NAME', 'DIS_POPUL': 'DIS_POPUL', });
lyr_Malawi_TAs_Wards_Areas_0.set('fieldImages', {'REG_NAME': '', 'REG_CODE': '', 'DIST_NAME': '', 'TYPE_NAME': '', 'ADM_DESIGN': '', 'DIST_CODE': '', 'ADM_CODE': '', });
lyr_districtbnd_1.set('fieldImages', {'AREA': 'TextEdit', 'PERIMETER': 'TextEdit', 'MA_DIST_': 'TextEdit', 'MA_DIST_ID': 'TextEdit', 'HECTARES': 'TextEdit', 'KM_SQ': 'TextEdit', 'DIST_NAME': 'TextEdit', 'DIS_POPUL': 'TextEdit', });
lyr_Malawi_TAs_Wards_Areas_0.set('fieldLabels', {'REG_NAME': 'no label', 'REG_CODE': 'no label', 'DIST_NAME': 'no label', 'TYPE_NAME': 'no label', 'ADM_DESIGN': 'no label', 'DIST_CODE': 'no label', 'ADM_CODE': 'no label', });
lyr_districtbnd_1.set('fieldLabels', {'AREA': 'no label', 'PERIMETER': 'no label', 'MA_DIST_': 'no label', 'MA_DIST_ID': 'no label', 'HECTARES': 'no label', 'KM_SQ': 'no label', 'DIST_NAME': 'no label', 'DIS_POPUL': 'no label', });
lyr_districtbnd_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});