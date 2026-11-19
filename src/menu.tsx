import { createRoot } from "react-dom/client";
import { MenuProductHero, type MenuCategory } from "@/components/ui/menu-product-hero";

const categories: [MenuCategory, ...MenuCategory[]] = [
  {
    id: "pollo",
    label: "Pollo",
    optionLabel: "Preparación",
    products: [
      {
        id: "broaster", title: "Pollo", accent: "broaster", word: "Broaster",
        description: "Dorado, crocante por fuera y jugoso por dentro.",
        photo: "/assets/menu-broaster.webp",
        tone: "dorado", preparation: "broaster",
      },
      {
        id: "spiedo", title: "Pollo", accent: "al spiedo", word: "Spiedo",
        description: "Pollo asado y doradito para disfrutar o compartir.",
        photo: "/assets/menu-spiedo.webp",
        tone: "rojo", preparation: "al spiedo",
      },
    ],
  },
  {
    id: "hamburguesas", label: "Hamburguesas",
    products: [{
      id: "hamburguesas", title: "Hamburguesas", word: "Hamburguesas",
      description: "Pregúntanos por las hamburguesas disponibles hoy.",
      photo: "/assets/menu-hamburguesas.webp", tone: "rojo",
      inquiry: "¿Qué hamburguesas tienen hoy y cuánto cuestan?",
    }],
  },
  {
    id: "porciones", label: "Porciones", optionLabel: "Elige tu porción",
    products: [
      {
        id: "papas", title: "Papas", word: "Papas",
        description: "Agrega una porción de papas a tu pedido.",
        photo: "/assets/menu-papas.webp", tone: "dorado", orderItem: "una porción de papas",
      },
      {
        id: "arroz", title: "Arroz", word: "Arroz",
        description: "Agrega una porción de arroz a tu pedido.",
        photo: "/assets/menu-arroz.webp", tone: "dorado", orderItem: "una porción de arroz",
      },
      {
        id: "fideo", title: "Fideo", word: "Fideo",
        description: "Agrega una porción de fideo a tu pedido.",
        photo: "/assets/menu-fideo.webp", tone: "dorado", orderItem: "una porción de fideo",
      },
    ],
  },
  {
    id: "snacks", label: "Snacks", optionLabel: "Elige tu snack",
    products: [
      {
        id: "conito-queso-nacho", title: "Conito queso nacho", word: "Conitos",
        description: "Conitos Dr. Picks sabor queso nacho.",
        photo: "/assets/menu-conito-queso-nacho.webp", tone: "dorado",
        price: 4, orderItem: "una bolsa de Conito queso nacho",
      },
      {
        id: "cheetos-queso", title: "Cheetos queso", word: "Cheetos",
        description: "Snack horneado sabor queso.",
        photo: "/assets/menu-cheetos-queso.webp", tone: "dorado",
        price: 3, orderItem: "una bolsa de Cheetos queso",
      },
      {
        id: "mabels-wafer", title: "Mabel’s Wafer", word: "Mabel’s",
        description: "Galleta wafer de chocolate.",
        photo: "/assets/menu-mabels-wafer.webp", tone: "rojo",
        price: 7, orderItem: "un Mabel’s Wafer",
      },
      {
        id: "vizzio", title: "Vizzio", word: "Vizzio",
        description: "Almendras cubiertas con chocolate.",
        photo: "/assets/menu-vizzio.webp", tone: "dorado",
        price: 25, orderItem: "una caja de Vizzio",
      },
    ],
  },
  {
    id: "sodas", label: "Sodas",
    products: [{
      id: "sodas", title: "Sodas", word: "Sodas",
      description: "Acompaña tu comida con una soda. Consulta sabores y tamaños.",
      photo: "/assets/menu-sodas.webp", tone: "rojo",
      inquiry: "¿Qué sodas tienen hoy y a qué precio?",
    }],
  },
  {
    id: "jugos", label: "Jugos",
    products: [{
      id: "jugos", title: "Jugos", accent: "Tropi Frut", word: "Tropi Frut",
      description: "Consulta los sabores y tamaños de Tropi Frut disponibles.",
      photo: "/assets/menu-jugos.webp", tone: "fresco",
      inquiry: "¿Qué sabores y tamaños de jugo Tropi Frut tienen hoy y a qué precio?",
    }],
  },
  {
    id: "agua", label: "Agua",
    products: [{
      id: "agua", title: "Agua", word: "Agua",
      description: "Agrega agua a tu pedido. Consulta las presentaciones disponibles.",
      photo: "/assets/menu-agua.webp", tone: "fresco",
      inquiry: "¿Qué presentaciones de agua tienen y a qué precio?",
    }],
  },
];

const root = document.getElementById("menu-root");

if (root) {
  const product = new URLSearchParams(window.location.search).get("producto");
  createRoot(root).render(<MenuProductHero categories={categories} initialProduct={product} />);
}
