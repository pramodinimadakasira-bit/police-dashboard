import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

// Fix for default markers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function App() {
  return (
    <div style={{minHeight: '100vh', backgroundColor: '#f5f5f5', fontFamily: 'Arial, sans-serif'}}>
      {/* Header */}
      <div style={{
        backgroundColor: '#1e40af', 
        color: 'white', 
        padding: '16px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
      }}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <h1 style={{fontSize: '28px', fontWeight: 'bold', margin: '0'}}>🚔 Police Dashboard</h1>
          <div style={{fontSize: '14px'}}>
            <span style={{
              backgroundColor: '#10b981', 
              color: 'white',
              padding: '6px 12px', 
              borderRadius: '20px', 
              marginRight: '12px'
            }}>● Online</span>
            <span>21-09-2025 15:40</span>
          </div>
        </div>
      </div>
      
      {/* Main Layout */}
      <div style={{display: 'flex', height: 'calc(100vh - 80px)'}}>
        {/* Left Sidebar */}
        <div style={{
          width: '300px',
          backgroundColor: 'white',
          padding: '20px',
          boxShadow: '2px 0 8px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{fontSize: '20px', fontWeight: 'bold', marginBottom: '20px', color: '#333'}}>👥 Active Tourists</h2>
          
          {/* Safe Tourist */}
          <div style={{
            backgroundColor: '#dcfce7',
            borderLeft: '5px solid #22c55e',
            padding: '16px',
            marginBottom: '12px',
            borderRadius: '8px'
          }}>
            <p style={{fontWeight: 'bold', margin: '0 0 4px 0', color: '#166534'}}>Tourist #001</p>
            <p style={{fontSize: '14px', color: '#166534', margin: '0'}}>Status: Safe ✅</p>
          </div>
          
          {/* SOS Tourist */}
          <div style={{
            backgroundColor: '#fecaca',
            borderLeft: '5px solid #ef4444',
            padding: '16px',
            marginBottom: '12px',
            borderRadius: '8px'
          }}>
            <p style={{fontWeight: 'bold', margin: '0 0 4px 0', color: '#991b1b'}}>Tourist #002</p>
            <p style={{fontSize: '14px', color: '#991b1b', margin: '0'}}>Status: SOS Alert! 🚨</p>
          </div>
          
          {/* Warning Tourist */}
          <div style={{
            backgroundColor: '#fef3c7',
            borderLeft: '5px solid #f59e0b',
            padding: '16px',
            marginBottom: '12px',
            borderRadius: '8px'
          }}>
            <p style={{fontWeight: 'bold', margin: '0 0 4px 0', color: '#92400e'}}>Tourist #003</p>
            <p style={{fontSize: '14px', color: '#92400e', margin: '0'}}>Status: No Signal ⚠️</p>
          </div>
        </div>
        
        {/* Map Area */}
        <div style={{
          flex: '1',
          backgroundColor: '#eff6ff',
          padding: '20px'
        }}>
          <h2 style={{fontSize: '20px', fontWeight: 'bold', marginBottom: '20px', color: '#333'}}>🗺️ Live Tourist Map</h2>
          <MapContainer 
            center={[17.3850, 78.4867]} 
            zoom={13} 
            style={{height: '500px', borderRadius: '12px'}}
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            
            {/* Safe Tourist */}
            <Marker position={[17.3850, 78.4867]}>
              <Popup>
                <strong>Tourist #001</strong><br/>
                Status: Safe ✅<br/>
                Last Update: 2 min ago
              </Popup>
            </Marker>
            
            {/* SOS Tourist */}
            <Marker position={[17.3900, 78.4900]}>
              <Popup>
                <strong>Tourist #002</strong><br/>
                Status: SOS Alert! 🚨<br/>
                Last Update: Just now
              </Popup>
            </Marker>
            
            {/* Missing Tourist */}
            <Marker position={[17.3800, 78.4800]}>
              <Popup>
                <strong>Tourist #003</strong><br/>
                Status: No Signal ⚠️<br/>
                Last Update: 6 min ago
              </Popup>
            </Marker>
          </MapContainer>
        </div>
      </div>
    </div>
  );
}

export default App;