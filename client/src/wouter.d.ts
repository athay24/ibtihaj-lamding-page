declare module 'wouter' {
  import { ReactNode } from 'react';
  
  export function useLocation(): [string, (path: string) => void];
  export function useRoute(pattern: string): [boolean, Record<string, string>];
  export function useRouter(): any;
  export function Link(props: any): ReactNode;
  export function Route(props: any): ReactNode;
  export function Switch(props: any): ReactNode;
  export function Redirect(props: any): ReactNode;
  export function Router(props: any): ReactNode;
}
