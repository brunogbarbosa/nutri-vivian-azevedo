export const site = {
  name: "Vivian Azevedo",
  profession: "Nutricionista",
  title: "Vivian Azevedo | Nutricionista em Salvador e online",
  // TODO: confirmar o WhatsApp exato com a profissional antes de
  // divulgar. O perfil @vivianazevedonutri aponta os agendamentos e o
  // Programa Emagreça e Permaneça para
  // linktr.ee/vivianazevedonutricionista, mas o número não pôde ser
  // confirmado seguindo o link; por isso os CTAs levam ao link da bio.
  // CRN e endereço do consultório não constam no perfil — confirmar
  // antes de divulgar.
  contactUrl: "https://linktr.ee/vivianazevedonutricionista",
  instagram: "https://www.instagram.com/vivianazevedonutri/",
  instagramHandle: "@vivianazevedonutri",
  description:
    "Vivian Azevedo, nutricionista em Salvador e online. Nutrição voltada ao emagrecimento sustentável, com estratégia para a sua rotina e o Programa Emagreça e Permaneça.",
};

export function bookingLink(
  // O formato (presencial/online) é combinado no agendamento pelo
  // link da bio enquanto o WhatsApp não é confirmado (ver TODO acima).
  _kind: "presencial" | "online" | "geral" = "geral",
) {
  return site.contactUrl;
}
