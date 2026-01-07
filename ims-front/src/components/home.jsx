import '../App.css';
import { useNavigate } from 'react-router-dom';
import { userAtom, isAuthenticatedAtom } from './user-session';
import { useAtomValue } from 'jotai';
import Admin from './admin';


export default function Home() {
  const navigate = useNavigate(); // programmatically navigate between routes

  const isAuthenticated = useAtomValue(isAuthenticatedAtom);
  const user = useAtomValue(userAtom);
  const isAdmin = user?.role === 999;

  return (
    
    <div className='backdrop'>
    {
      isAuthenticated &&
      <div>
        <h2>Inventory Management System</h2>
        <p className='textblock'></p>
        <button onClick={() => navigate('/products') } style={{margin: '2px'}}>Products</button>
        <button onClick={() => navigate('/inventory-tracking')} style={{margin: '2px'}}>Inventory Tracking</button>
        <button onClick={() => navigate('/order-management')} style={{margin: '2px'}}>Order Management</button>
        <button onClick={() => navigate('/reporting')} style={{margin: '2px'}}>Reporting</button>
        <button onClick={() => navigate('/analytics')} style={{margin: '2px'}}>Analytics</button>
        <button onClick={() => navigate('/demand-forecasting')} style={{margin: '2px'}}>Demand Forecasting</button>
        <button onClick={() => navigate('/stock-optimization')} style={{margin: '2px'}}>Stock Optimization</button>
      </div>
    }
    {
      isAuthenticated &&
      isAdmin &&
      <div>
        <hr/>
        <Admin />
      </div>
    }
    {
      !isAuthenticated && <div>{navigate('/login')}</div>
    }
    </div>
  );
}