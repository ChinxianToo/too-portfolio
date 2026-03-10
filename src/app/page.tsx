import { Suspense } from 'react';
import Profile from './_components/profile';

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Profile />
    </Suspense>
  );
}
