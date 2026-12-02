from tessellation import TessellationConfiguration
from tessellation import HyperbolicTessellation


def test_generate_many_tessellations(tmp_path):
    # test we can generate and write many to svg files without error
    for p in range(3, 8):
        for q in range(3, 8):
            if (p - 2) * (q - 2) > 4:
                config = TessellationConfiguration(p, q)
                tessellation = HyperbolicTessellation(config)
                tessellation.render(
                    filename=tmp_path / f"tessellation_{p}_{q}.svg",
                    canvas_width=500,
                )
