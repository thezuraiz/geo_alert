import React from "react";
import MapView, { Marker } from "react-native-maps";

const AddNewPlace = () => {
  return (
    <MapView
      initialRegion={{
        latitude: 33.6844,
        longitude: 73.0479,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      }}
    >
      <Marker
        coordinate={{ latitude: 33.6844, longitude: 73.0479 }}
        title="Islamabad"
      />
    </MapView>
  );
};

export default AddNewPlace;
