import { describe, expect, it } from 'vitest';
import projetJson from '../projets/van-mathieu.json';
import { bilanEnergie, bilanMasse, budget, collisions, horsCaisse } from '../src/calculs/bilans';
import type { Projet } from '../src/modele/types';

const projet = projetJson as unknown as Projet;

describe('bilan de masse', () => {
  it('reste sous le PTAC avec les charges variables', () => {
    const b = bilanMasse(projet);
    expect(b.total).toBeLessThan(projet.porteur.ptac);
    expect(b.essieuAV + b.essieuAR).toBeCloseTo(b.total, 6);
  });

  it('retrouve 40 % à l\'arrière pour le fourgon vide seul', () => {
    const vide: Projet = { ...projet, objets: [], chargesVariables: [] };
    const b = bilanMasse(vide);
    expect(b.essieuAR / b.total).toBeCloseTo(0.4, 2);
  });

  it('calcule le moment par rapport à l\'essieu avant', () => {
    const p: Projet = {
      ...projet,
      porteur: { ...projet.porteur, masseVide: 0 },
      chargesVariables: [],
      objets: [{ id: 'a', nom: 'charge sur l\'essieu AR', categorie: 'equipement', pos: [2690, -10, 0], dims: [20, 20, 20], masse: 100 }],
    };
    const b = bilanMasse(p);
    expect(b.essieuAR).toBeCloseTo(100, 6);
    expect(b.essieuAV).toBeCloseTo(0, 6);
  });
});

describe('cohérence géométrique', () => {
  it('aucun objet ne se chevauche', () => {
    const c = collisions(projet).map(([a, b]) => `${a.id} × ${b.id}`);
    expect(c).toEqual([]);
  });

  it('aucun objet ne sort de la caisse', () => {
    expect(horsCaisse(projet).map(o => o.id)).toEqual([]);
  });

  it('les parents existent', () => {
    const ids = new Set(projet.objets.map(o => o.id));
    for (const o of projet.objets) if (o.parent) expect(ids.has(o.parent), o.id).toBe(true);
  });
});

describe('énergie et budget', () => {
  it('donne un bilan énergétique plausible pour le télétravail', () => {
    const e = bilanEnergie(projet);
    expect(e.whJour).toBeGreaterThan(800);
    expect(e.whJour).toBeLessThan(2500);
  });

  it('sépare les phases 1 et 2', () => {
    const b = budget(projet);
    expect(b.phase1 + b.phase2).toBe(b.total);
    expect(b.phase2).toBeGreaterThan(0);
  });
});

describe('Bilan énergétique expliqué', () => {
  it('additionne puissance × durée et calcule la batterie utile', async () => {
    const { bilanEnergie } = await import('../src/calculs/bilans');
    const projet = (await import('../projets/van-mathieu.json')).default as unknown as import('../src/modele/types').Projet;
    const e = bilanEnergie(projet);
    expect(e.whJour).toBeCloseTo(e.lignes.reduce((s, l) => s + l.W * l.h, 0));
    expect(e.batterieAh).toBe(300);
    expect(e.utileWh).toBeCloseTo(300 * 12.8 * 0.9);
    expect(e.solaireWc).toBe(400);
    expect(e.saisons[0].productionWh).toBeCloseTo(400 * 5 * 0.75);
    expect(e.boosterA).toBe(30);
  });
});
