import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logout as logoutApi } from "../../services/apiAuth";
import { useNavigate } from "react-router-dom";

export function useLogout() {
  const navigate = useNavigate();
  const queryClitent = useQueryClient();

  const { mutate: logout, isPending: isLoading } = useMutation({
    mutationFn: logoutApi,
    onSuccess: () => {
      //* REMOVE ALL QUERIES FROM CACHE
      queryClitent.removeQueries();
      navigate("/login", { replace: true });
    },
  });

  return { logout, isLoading };
}
