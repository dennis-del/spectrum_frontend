/// <reference types="vite/client" />

// Add declarations for react-icons
declare module 'react-icons/bs' {
    import { IconType } from 'react-icons';
  }
  
  declare module 'react-icons/fi' {
    import { IconType } from 'react-icons';
  }
  
  declare module 'react-icons/bi' {
    import { IconType } from 'react-icons';
    export const BiSolidUpArrow: IconType;
    export const BiSolidDownArrow: IconType;
  }

  declare module 'react-icons/fa6' {
    import { IconType } from 'react-icons';
  }

  declare module 'react-icons/pi' {
    import { IconType } from 'react-icons';
  }

  declare module 'react-icons/ci' {
    import { IconType } from 'react-icons';
  }

  declare module 'react-icons/fa' {
    import { IconType } from 'react-icons';
  }
  
  declare module 'react-icons/io5' {
    import { IconType } from 'react-icons';
  }

  declare module 'react-icons/md' {
    import { IconType } from 'react-icons';
    export const MdArrowForwardIos: IconType;
  }

  declare module 'react-icons/lu' {
    import { IconType } from 'react-icons';
  }

  declare module 'react-icons/tb' {
    import { IconType } from 'react-icons';
  }

  declare module 'react-icons/lia' {
    import { IconType } from 'react-icons';
    export const LiaLongArrowAltRightSolid: IconType;
    export const LiaLongArrowAltLeftSolid: IconType;
  }


  declare module 'react-icons' {
    export interface IconBaseProps extends React.SVGAttributes<SVGElement> {
      size?: string | number;
      color?: string;
      title?: string;
    }
    
    export type IconType = (props: IconBaseProps) => JSX.Element;
  }