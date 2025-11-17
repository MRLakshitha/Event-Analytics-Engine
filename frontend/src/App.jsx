import React, {useState} from 'react';
import axios from 'axios';
const API = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export default function App(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [token,setToken]=useState('');
  const [apiKey,setApiKey]=useState('');
  const [eventRes,setEventRes]=useState('');
  const [summary,setSummary]=useState(null);

  const register = async ()=>{ try{ const r = await axios.post(`${API}/api/auth/register`, { email, password, name: 'User' }); alert(JSON.stringify(r.data)); }catch(e){ alert(e.response?.data?.error || e.message) } };
  const login = async ()=>{ try{ const r = await axios.post(`${API}/api/auth/login`, { email, password }); setToken(r.data.token); alert('Logged in'); }catch(e){ alert(e.response?.data?.error || e.message) } };
  const createApp = async ()=>{ try{ const r = await axios.post(`${API}/api/auth/register-app`, { name: 'MySite' }, { headers: { Authorization: 'Bearer '+token } }); setApiKey(r.data.apiKey); alert('App created'); }catch(e){ alert(e.response?.data?.error || e.message) } };
  const sendEvent = async ()=>{ try{ const r = await axios.post(`${API}/api/analytics/collect`, { event: 'login_form_cta_click', url: 'https://example.com/page', referrer: 'https://google.com', device: 'mobile', ipAddress: '1.2.3.4', timestamp: new Date().toISOString(), userId: 'demo-user', metadata: { browser: 'Chrome' } }, { headers: { 'x-api-key': apiKey } }); setEventRes(JSON.stringify(r.data)); }catch(e){ alert(e.response?.data?.error || e.message) } };
  const getSummary = async ()=>{ try{ const r = await axios.get(`${API}/api/analytics/event-summary?event=login_form_cta_click`); setSummary(r.data); }catch(e){ alert(e.response?.data?.error || e.message) } };

  return (
    <div style={{padding:20,fontFamily:'Arial'}}>
      <h2>Unified Analytics — Demo Dashboard</h2>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr', gap:10}}>
        <div>
          <h4>Auth</h4>
          <input placeholder='email' value={email} onChange={e=>setEmail(e.target.value)} /><br/>
          <input placeholder='password' value={password} onChange={e=>setPassword(e.target.value)} type='password' /><br/>
          <button onClick={register}>Register</button>
          <button onClick={login}>Login</button>
        </div>

        <div>
          <h4>App / API key</h4>
          <button onClick={createApp} disabled={!token}>Create App (get API key)</button><br/>
          <input placeholder='apiKey' value={apiKey} onChange={e=>setApiKey(e.target.value)} style={{width:'100%'}} />
        </div>

        <div>
          <h4>Send Event</h4>
          <button onClick={sendEvent} disabled={!apiKey}>Send Test Event</button>
          <div style={{marginTop:10}}>Event response: <pre>{eventRes}</pre></div>
        </div>

        <div>
          <h4>Analytics</h4>
          <button onClick={getSummary}>Get Event Summary</button>
          <pre>{summary ? JSON.stringify(summary, null, 2) : 'no data yet'}</pre>
        </div>
      </div>
    </div>
  )
}
