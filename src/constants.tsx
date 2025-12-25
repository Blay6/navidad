
import React from 'react';
import { GiftItem } from './types';
import { Code, Layers, Dices, Tv } from 'lucide-react';

export const GIFTS: GiftItem[] = [
  {
    id: 'programmer',
    icon: <Code className="w-8 h-8" />,
    title: 'Programador Personal de Por Vida',
    description: 'Soy tu programador personal para cualquier proyecto, idea o necesidad que tengas. Sin límites, sin fechas de vencimiento, de por vida. Cualquier cosa que necesites programar, ahí estaré.',
    tag: 'VITALICIO'
  },
  {
    id: 'creation',
    icon: <Layers className="w-8 h-8" />,
    title: 'Acceso Ilimitado a Herramientas de Creación de contenido',
    description: 'Acceso completo y gratuito de por vida a todas mis herramientas de creación de contenido mediante archivos de programación. Todas las utilidades, scripts y programas que desarrolle estarán disponibles para ti.',
    tag: 'PROYECTO'
  },
  {
    id: 'blayprinter',
    icon: <Dices className="w-8 h-8" />,
    title: 'Acceso Vitalicio al Proyecto BlayPrinter',
    description: 'Acceso completo y permanente a mi proyecto de herramientas y estrategias para casinos. Todas las actualizaciones, mejoras y nuevas funcionalidades incluidas sin costo adicional.',
    tag: 'PROYECTO'
  },
  {
    id: 'dgo',
    icon: <Tv className="w-8 h-8" />,
    title: '1 Mes de DGO Premium',
    description: 'Disfruta de 1 mes completo de acceso premium a DGO para disfrutar de tus series y canales favoritos.',
    code: '9459847390',
    tag: 'ENTRETENIMIENTO'
  }
];
