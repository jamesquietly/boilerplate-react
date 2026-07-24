import { useMutation } from '@tanstack/react-query';
import postLogin from '../api/postLogin';
import { useUser } from '../../user/hooks/useUser';

const useLogin = (onSuccess?: () => void, onError?: (error: Error) => void) => {
  const { setUser } = useUser();
  return useMutation({
    mutationFn: postLogin,
    onSuccess: (data) => {
      setUser(data.user);
      onSuccess?.();
    },
    onError: (error) => {
      onError?.(error);
    },
  });
};

export default useLogin;
