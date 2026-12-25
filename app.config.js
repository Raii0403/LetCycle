// Melengkapi app.json: API key Google Maps diambil dari env, tidak ditulis di kode.
// Isi lewat: eas env:create --environment preview --name GOOGLE_MAPS_API_KEY --visibility sensitive
module.exports = ({ config }) => {
  const mapsKey = process.env.GOOGLE_MAPS_API_KEY;
  return {
    ...config,
    plugins: mapsKey
      ? [...config.plugins, ["react-native-maps", { androidGoogleMapsApiKey: mapsKey }]]
      : config.plugins,
    extra: { ...config.extra, hasGoogleMapsKey: Boolean(mapsKey) },
  };
};
