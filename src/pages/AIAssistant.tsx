// AI Assistant Page
import React, { useState } from 'react';
import axios from 'axios';

const AIAssistant: React.FC = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('/api/ai/query', { query });
      setResponse(res.data.response);
    } catch (error) {
      setResponse('Error: Unable to get AI response');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-assistant">
      <h2>AI Assistant</h2>
      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="query">Ask a question:</label>
            <textarea
              id="query"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter your healthcare-related question..."
              rows={4}
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Thinking...' : 'Submit'}
          </button>
        </form>
        {response && (
          <div className="response">
            <h3>Response:</h3>
            <p>{response}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIAssistant;
