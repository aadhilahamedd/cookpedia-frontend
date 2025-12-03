import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const userGuardGuard: CanActivateFn = () => {

  const router=inject(Router)

  if(sessionStorage.getItem('token') && JSON.parse(sessionStorage.getItem('user')||"").role=="user"){
    return true;
  }
  else{
    alert('unauthorized access')
    router.navigateByUrl('/login')
    return false
  }
  
};
