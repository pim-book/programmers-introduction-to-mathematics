from plot_waves import create_and_save_plots


def test_generate_plots(tmp_path):
    five_filename = tmp_path / "five.pdf"
    hundred_filename = tmp_path / "hundred.pdf"
    create_and_save_plots(five_filename, hundred_filename)
