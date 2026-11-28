import React from 'react';
const offices=[
 ['Head office','Italy, Rome','45 Casa di Maydwell, Via Thomas'],
 ['Corporate Headquarters','Italy, Milan','102 Mapleweg, Suite 5'],
 ['Main Headquarters','Netherlands, Amsterdam','78 Groenveldlaan, Appartement 12'],
 ['Central Office','Netherlands, Rotterdam','56 Eikenlaan, Verdieping 3'],
 ['Administrative Office','Italy, Florence','34 Dennenweg, Eenheid 7'],
 ['Executive Office','Netherlands, Utrecht','90 Berkenstraat, Kamer 4'],
 ['Main Office','Italy, Venice','12 Cederweg, Suite 2'],
 ['Corporate Office','Netherlands, The Hague','45 Lindeweg, Verdieping 1'],
 ['Headquarters','Italy, Bologna','23 Wilgenlaan, Appartement 3'],
 ['Main Office','Netherlands, Eindhoven','67 Kersenlaan, Suite 8'],
 ['Central Office','Italy, Turin','11 Sparrenweg, Verdieping 2'],
 ['Corporate Headquarters','Netherlands, Groningen','88 Sparstraat, Eenheid 6'],
 ['Executive Headquarters','Italy, Naples','33 Essenweg, Kamer 1'],
 ['Main Office','Netherlands, Tilburg','22 Populierenstraat, Suite 9'],
];
export default function ServicesSection(){return <section className="services editorial-services" id="services" aria-label="Architecture and offices"><h2 className="services-statement" aria-label="Architectural concept, facade and planning solutions, sketch project, working documentation, visualizations.">{['Architectural concept, facade and','planning solutions, sketch project,','working documentation,','visualizations.'].map(line=><span className="services-line-mask" key={line}><span className="services-line">{line}</span>{' '}</span>)}</h2><div className="office-directory"><span className="office-label">Offices</span><div className="office-list" aria-label="Illustrative office directory">{offices.map(([name,city,address],i)=><a className="office-row" key={`${city}-${i}`} href={`mailto:hello@varenne.studio?subject=${encodeURIComponent('Studio visit — '+city)}`} aria-label={`Enquire about ${name}, ${city}`}><span className="office-rule"/><span className="office-row-inner"><span className="office-name">{name}</span><span>{city}</span><span>{address}</span><svg aria-hidden="true" viewBox="0 0 10 10"><path d="M2 8 8 2M2.5 2H8v5.5"/></svg></span></a>)}<p className="office-note">Illustrative studio directory</p></div></div></section>}
