from pathlib import Path
import random
import tarfile

from mnist_network import train_mnist


def test_train_mnist(tmp_path):
    random.seed(1)
    mnist_archive = Path(__file__).parent / "mnist" / "mnist.tar.gz"

    with tarfile.open(mnist_archive) as tar:
        tar.extractall(tmp_path, filter="data")

    train_mnist(tmp_path, num_epochs=1)
