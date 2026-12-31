# reads atom positions from an mmCIF file: chains -> list of (res number, atom name, xyz)
import shlex
def atoms(path, want=None):
    cols=[]; out=[]; on=False
    for L in open(path):
        if L.startswith("_atom_site."): cols.append(L.strip().split(".")[1]); on=True; continue
        if on and (L.startswith("ATOM") or L.startswith("HETATM")):
            p=L.split(); d=dict(zip(cols,p))
            if want and not want(d): continue
            out.append((d["group_PDB"],d["auth_asym_id"],int(d["auth_seq_id"]),d["label_atom_id"].strip('"'),d["label_comp_id"],float(d["Cartn_x"]),float(d["Cartn_y"]),float(d["Cartn_z"])))
        elif on and L.startswith("#"): break
    return out
