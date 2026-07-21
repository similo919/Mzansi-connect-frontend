function TaxiSearchPage() {
  return (
    <div style={{ padding: '50px', textAlign: 'center', backgroundColor: '#f4f4f9', minHeight: '80vh' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', padding: '30px', background: 'white', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
        <h1 style={{ color: '#333' }}>Taxi Route Search</h1>
        <p style={{ color: '#666', marginBottom: '20px' }}>Find your affordable route today.</p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <select style={{ padding: '12px', borderRadius: '5px', border: '1px solid #ccc' }}>
            <option>Select Departure (From)</option>
            <option value="boksburg">Boksburg</option>
            <option value="johannesburg">Johannesburg</option>
          </select>
          
          <select style={{ padding: '12px', borderRadius: '5px', border: '1px solid #ccc' }}>
            <option>Select Destination (To)</option>
            <option value="johannesburg">Johannesburg</option>
            <option value="boksburg">Boksburg</option>
          </select>
          
          <button style={{ padding: '12px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px' }}>
            Find Route
          </button>
        </div>
      </div>
    </div>
  );
}
export default TaxiSearchPage;