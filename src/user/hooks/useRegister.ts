import { useMutation } from '@tanstack/react-query';
import postRegister from '../api/postRegister';

const useRegister = (onSuccess?: () => void, onError?: (error: Error) => void) => {
  return useMutation({
    mutationFn: postRegister,
    onSuccess,
    onError,
  });
};

export default useRegister;
