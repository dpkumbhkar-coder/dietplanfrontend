import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import AuthCard from './ui/AuthCard';
import Input from './ui/Input';
import Button from './ui/Button';
import { resetpassword } from '../api/auth.api';
const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      return setMessage("Passwords do not match");
    }
    try {
        const res = await resetpassword(token,password)
        console.log(res)
        alert(res.message)
        navigate('/login')
    } catch (error) {
       setMessage(
        error.response?.data?.message || "Reset failed"
      );
    }
    
  };

  return (
    <AuthCard>
      <form className='space-y-4' onSubmit={handleSubmit}>
        <Input 
         label={'new Password'}
          type='password'
         placeholder={'Create New Password'}
         name={'newpassword'}
         value={password}
         onChange={(e)=>setPassword(e.target.value)}
        />
        <Input 
         label={'conform password'}
         type='password'
         placeholder={'Conform New Password'}
         name={'conformpassword'}
         value={confirmPassword}
         onChange={(e)=>setConfirmPassword(e.target.value)}
        />
        <Button children={'Reset password'} type='submit'/>

      </form>
    </AuthCard>
  );
};

export default ResetPassword;
